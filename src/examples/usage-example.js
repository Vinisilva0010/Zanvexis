/**
 * EXEMPLO DE USO - Sistema de Verificação de Planos
 * Este arquivo demonstra como usar as funções e hooks criados
 */

import { useUserPlan, useAutomationAccess, useIsPremium } from '../hooks/useUserPlan';
import { checkUserPlan, handlePremiumClick } from '../utils/planVerification';

// ====== EXEMPLO 1: Hook Principal ======
function AutomationComponent() {
  const {
    isPremium,
    isFree,
    isLoading,
    plan,
    canAccess,
    handleAutomationClick,
    redirectToUpgrade
  } = useUserPlan();

  if (isLoading) {
    return <div>Carregando...</div>;
  }

  return (
    <div>
      <h2>Plano Atual: {plan === 'premium' ? 'Premium ⭐' : 'Gratuito'}</h2>
      
      {isPremium ? (
        <button onClick={() => handleAutomationClick('analytics-pro', '/analytics')}>
          🚀 Acessar Analytics Pro
        </button>
      ) : (
        <button onClick={() => redirectToUpgrade('analytics-pro')}>
          ⬆️ Upgrade para Premium
        </button>
      )}
    </div>
  );
}

// ====== EXEMPLO 2: Hook Específico para Automação ======
function AnalyticsProCard() {
  const {
    hasAccess,
    isPremiumAutomation,
    needsUpgrade,
    upgradeMessage,
    executeAutomation,
    upgradeUrl
  } = useAutomationAccess('analytics-pro');

  return (
    <div className="automation-card">
      <h3>Analytics Pro</h3>
      <p>Análises avançadas e insights profundos</p>
      
      {isPremiumAutomation && (
        <span className="premium-badge">⭐ Premium</span>
      )}
      
      {hasAccess ? (
        <button 
          onClick={() => executeAutomation('/automacoes/analytics-pro')}
          className="access-button"
        >
          🚀 Acessar Agora
        </button>
      ) : needsUpgrade ? (
        <div>
          <p className="upgrade-message">{upgradeMessage}</p>
          <a href={upgradeUrl} className="upgrade-button">
            ⬆️ Fazer Upgrade
          </a>
        </div>
      ) : (
        <button 
          onClick={() => executeAutomation('/automacoes/analytics-pro')}
          className="access-button"
        >
          🆓 Usar Gratuitamente
        </button>
      )}
    </div>
  );
}

// ====== EXEMPLO 3: Hook Simples ======
function UserPlanIndicator() {
  const { isPremium, isLoading } = useIsPremium();

  if (isLoading) return null;

  return (
    <div className={`plan-indicator ${isPremium ? 'premium' : 'free'}`}>
      {isPremium ? '⭐ Premium' : '🆓 Gratuito'}
    </div>
  );
}

// ====== EXEMPLO 4: Uso Direto das Funções Utilitárias ======
function ExampleComponent({ user }) {
  // Verificação direta
  const userPlan = checkUserPlan(user);
  console.log('Plano do usuário:', userPlan); // 'premium' ou 'free'

  // Handler para clique
  const handleClick = () => {
    handlePremiumClick(user, 'chatbot-ia', '/automacoes/chatbot-ia');
  };

  return (
    <button onClick={handleClick}>
      {userPlan === 'premium' ? 'Acessar Chatbot IA' : 'Ver Chatbot IA (Upgrade Necessário)'}
    </button>
  );
}

// ====== EXEMPLO 5: Lista de Automações com Controle de Acesso ======
function AutomationsList() {
  const { canAccess, isPremium, handleAutomationClick } = useUserPlan();

  const automations = [
    { id: 'gerador-qrcode', name: 'Gerador QR Code', url: '/automacoes/gerador-qrcode', premium: false },
    { id: 'analytics-pro', name: 'Analytics Pro', url: '/automacoes/analytics-pro', premium: true },
    { id: 'chatbot-ia', name: 'Chatbot IA', url: '/automacoes/chatbot-ia', premium: true },
    { id: 'sistema-estoque', name: 'Sistema Estoque', url: '/automacoes/sistema-estoque', premium: true },
  ];

  return (
    <div className="automations-grid">
      {automations.map(automation => (
        <div key={automation.id} className="automation-card">
          <h3>{automation.name}</h3>
          
          {automation.premium && (
            <span className="premium-badge">⭐ Premium</span>
          )}
          
          <button
            onClick={() => handleAutomationClick(automation.id, automation.url)}
            className={canAccess(automation.id) ? 'btn-primary' : 'btn-upgrade'}
          >
            {automation.premium && !isPremium 
              ? '⬆️ Upgrade Necessário' 
              : '🚀 Acessar'
            }
          </button>
        </div>
      ))}
    </div>
  );
}

// ====== TESTE DE FUNÇÕES ======
export const testPlanVerification = () => {
  // Simular usuários para teste
  const freeUser = {
    id: 'user_free_123',
    publicMetadata: {}
  };

  const premiumUser = {
    id: 'user_premium_456',
    publicMetadata: {
      plan: 'premium',
      stripeCustomerId: 'cus_test123'
    }
  };

  // Testes
  console.log('=== TESTES DE VERIFICAÇÃO DE PLANO ===');
  
  console.log('Usuário Gratuito:');
  console.log('- Plano:', checkUserPlan(freeUser)); // Deve retornar 'free'
  console.log('- Pode acessar premium:', canAccessPremiumAutomation(freeUser, 'analytics-pro')); // Deve retornar false
  
  console.log('\nUsuário Premium:');
  console.log('- Plano:', checkUserPlan(premiumUser)); // Deve retornar 'premium'
  console.log('- Pode acessar premium:', canAccessPremiumAutomation(premiumUser, 'analytics-pro')); // Deve retornar true
  
  console.log('\n=== URLs DE UPGRADE ===');
  console.log('URL para analytics-pro:', generateUpgradeUrl('analytics-pro', 'test'));
  
  return {
    freeUserPlan: checkUserPlan(freeUser),
    premiumUserPlan: checkUserPlan(premiumUser),
    freeUserCanAccess: canAccessPremiumAutomation(freeUser, 'analytics-pro'),
    premiumUserCanAccess: canAccessPremiumAutomation(premiumUser, 'analytics-pro')
  };
};

// Executar testes (remover em produção)
if (typeof window === 'undefined') {
  // Apenas no servidor/build
  const results = testPlanVerification();
  console.log('Resultados dos testes:', results);
}

