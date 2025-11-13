/**
 * Sistema de Verificação de Planos - Zanvexis
 * Funções para verificar e controlar acesso a automações premium
 */

/**
 * Verifica o plano do usuário baseado nos dados do Clerk
 * @param {Object} user - Objeto do usuário do Clerk
 * @returns {string} - 'premium' ou 'free'
 */
export const checkUserPlan = (user) => {
  console.log('🔍 Verificando plano do usuário:', {
    userId: user?.id,
    email: user?.emailAddresses?.[0]?.emailAddress,
    publicMetadata: user?.publicMetadata,
    privateMetadata: user?.privateMetadata,
    unsafeMetadata: user?.unsafeMetadata
  });

  // Verificações múltiplas para determinar se é premium (em ordem de prioridade):
  
  // 0. Verificar se foi cancelado (prioridade máxima)
  if (user?.publicMetadata?.subscriptionStatus === 'canceled' || 
      user?.privateMetadata?.subscriptionStatus === 'canceled') {
    console.log('❌ Usuario cancelado - acesso negado');
    return 'free';
  }
  
  // 1. Verificar publicMetadata (principal)
  if (user?.publicMetadata?.plan === 'premium' || user?.publicMetadata?.subscription === 'premium') {
    console.log('✅ Usuario Premium (publicMetadata.plan/subscription)');
    return 'premium';
  }
  
  // 2. Verificar privateMetadata (mais seguro)
  if (user?.privateMetadata?.plan === 'premium' || user?.privateMetadata?.subscription === 'premium') {
    console.log('✅ Usuario Premium (privateMetadata.plan/subscription)');
    return 'premium';
  }
  
  // 3. Verificar se tem stripe customer ID (indica pagamento processado)
  if (user?.publicMetadata?.stripeCustomerId || user?.privateMetadata?.stripeCustomerId) {
    console.log('✅ Usuario Premium (stripeCustomerId encontrado)');
    return 'premium';
  }

  // 4. Verificar se tem subscription ID do Stripe
  if (user?.publicMetadata?.stripeSubscriptionId || user?.privateMetadata?.stripeSubscriptionId) {
    console.log('✅ Usuario Premium (stripeSubscriptionId encontrado)');
    return 'premium';
  }

  // 5. Verificar status de pagamento
  if (user?.publicMetadata?.paymentStatus === 'completed' || user?.privateMetadata?.paymentStatus === 'completed') {
    console.log('✅ Usuario Premium (paymentStatus: completed)');
    return 'premium';
  }

  // 6. Verificar se tem data de ativação do plano
  if (user?.publicMetadata?.planActivatedAt || user?.privateMetadata?.planActivatedAt) {
    console.log('✅ Usuario Premium (planActivatedAt encontrado)');
    return 'premium';
  }
  
  // 7. Verificar unsafeMetadata (compatibilidade com versões antigas)
  if (user?.unsafeMetadata?.plan === 'premium' || user?.unsafeMetadata?.subscription === 'premium') {
    console.log('✅ Usuario Premium (unsafeMetadata)');
    return 'premium';
  }
  
  // 8. Verificar campo direto no user (compatibilidade)
  if (user?.plan === 'premium') {
    console.log('✅ Usuario Premium (user.plan direto)');
    return 'premium';
  }

  // 9. Verificar se tem planName premium nos metadados
  if (user?.publicMetadata?.planName?.toLowerCase().includes('premium') || 
      user?.publicMetadata?.planName?.toLowerCase().includes('professional')) {
    console.log('✅ Usuario Premium (planName contém premium/professional)');
    return 'premium';
  }
  
  console.log('❌ Usuario Free (nenhum critério premium atendido)');
  console.log('🔍 Dados analisados:', {
    publicPlan: user?.publicMetadata?.plan,
    privatePlan: user?.privateMetadata?.plan,
    stripeCustomerId: user?.publicMetadata?.stripeCustomerId,
    stripeSubscriptionId: user?.publicMetadata?.stripeSubscriptionId,
    paymentStatus: user?.publicMetadata?.paymentStatus,
    planActivatedAt: user?.publicMetadata?.planActivatedAt,
    planName: user?.publicMetadata?.planName
  });
  
  // Default: usuário gratuito
  return 'free';
};

/**
 * Verifica se o usuário pode acessar uma automação premium
 * @param {Object} user - Objeto do usuário do Clerk
 * @param {string} automationId - ID da automação
 * @returns {boolean} - true se pode acessar, false se não pode
 */
export const canAccessPremiumAutomation = (user, automationId) => {
  const userPlan = checkUserPlan(user);
  
  // Log para debug (remover em produção se necessário)
  console.log('🔍 Verificando acesso premium:', {
    userId: user?.id,
    userPlan,
    automationId,
    canAccess: userPlan === 'premium'
  });
  
  return userPlan === 'premium';
};

/**
 * Gera URL para upgrade de plano
 * @param {string} automationId - ID da automação que triggou o upgrade
 * @param {string} reason - Motivo do upgrade (padrão: 'automation')
 * @returns {string} - URL para página de planos com parâmetros
 */
export const generateUpgradeUrl = (automationId, reason = 'automation') => {
  const params = new URLSearchParams();
  
  if (automationId) {
    params.append('upgrade', automationId);
  }
  
  params.append('reason', reason);
  params.append('source', 'premium_check');
  
  return `/planos?${params.toString()}`;
};

/**
 * Manipula clique em automação premium
 * @param {Object} user - Objeto do usuário do Clerk
 * @param {string} automationId - ID da automação
 * @param {string} automationUrl - URL da automação
 */
export const handlePremiumClick = (user, automationId, automationUrl) => {
  console.log('🖱️ Clique em automação premium:', {
    userId: user?.id,
    automationId,
    automationUrl,
    userPlan: checkUserPlan(user)
  });
  
  if (checkUserPlan(user) === 'premium') {
    // Usuário premium: abre automação com API key
    const apiKey = user?.publicMetadata?.apiKey || 
                   user?.privateMetadata?.apiKey || 
                   user?.apiKey || 
                   'demo_key'; // fallback para desenvolvimento
    
    const urlWithToken = `${automationUrl}?token=${apiKey}&user=${user?.id}`;
    
    console.log('✅ Abrindo automação premium para usuário autorizado');
    window.open(urlWithToken, '_blank');
    
  } else {
    // Usuário gratuito: redireciona para planos
    console.log('⚠️ Usuário gratuito tentou acessar automação premium - redirecionando');
    window.location.href = generateUpgradeUrl(automationId, 'premium_automation_access');
  }
};

/**
 * Verifica se uma automação específica é premium
 * @param {string} automationId - ID da automação
 * @returns {boolean} - true se é premium, false se é gratuita
 */
export const isAutomationPremium = (automationId) => {
  // Lista de automações premium (pode vir de um arquivo de config ou API)
  const premiumAutomations = [
    'analytics-pro',
    'chatbot-ia',
    'sistema-estoque',
    'gerador-contratos',
    'gerador-landing',
    'funiltrack'
  ];
  
  return premiumAutomations.includes(automationId);
};

/**
 * Obtém mensagem de upgrade personalizada
 * @param {string} automationId - ID da automação
 * @returns {string} - Mensagem personalizada para o upgrade
 */
export const getUpgradeMessage = (automationId) => {
  const messages = {
    'analytics-pro': 'Desbloqueie análises avançadas e insights profundos com o plano Premium!',
    'chatbot-ia': 'Crie chatbots inteligentes ilimitados com IA avançada no plano Premium!',
    'sistema-estoque': 'Gerencie seu estoque de forma profissional com automações Premium!',
    'gerador-contratos': 'Gere contratos jurídicos profissionais com o plano Premium!',
    'gerador-landing': 'Crie landing pages de alta conversão com o plano Premium!',
    'funiltrack': 'Transforme seu funil de vendas com automações Premium!',
    'default': 'Upgrade para Premium e acesse todas as automações avançadas!'
  };
  
  return messages[automationId] || messages.default;
};

/**
 * Valida se o usuário está logado
 * @param {Object} user - Objeto do usuário do Clerk
 * @returns {boolean} - true se está logado, false se não está
 */
export const isUserLoggedIn = (user) => {
  return !!(user && user.id);
};

/**
 * Obtém dados do plano do usuário para exibição
 * @param {Object} user - Objeto do usuário do Clerk
 * @returns {Object} - Objeto com informações do plano
 */
export const getUserPlanData = (user) => {
  const plan = checkUserPlan(user);
  
  return {
    plan,
    isPremium: plan === 'premium',
    isFree: plan === 'free',
    displayName: plan === 'premium' ? 'Premium' : 'Gratuito',
    canAccessPremium: plan === 'premium',
    upgradeRequired: plan === 'free'
  };
};

