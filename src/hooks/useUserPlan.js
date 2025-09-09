/**
 * Hook customizado para verificação de planos de usuário
 * Integra com o sistema Clerk existente
 */

import { useUser } from '@clerk/nextjs';
import { useMemo } from 'react';
import { 
  checkUserPlan, 
  canAccessPremiumAutomation, 
  generateUpgradeUrl, 
  handlePremiumClick,
  isAutomationPremium,
  getUpgradeMessage,
  isUserLoggedIn,
  getUserPlanData
} from '../utils/planVerification';

/**
 * Hook principal para gerenciamento de planos
 * @returns {Object} - Objeto com dados e funções do plano do usuário
 */
export const useUserPlan = () => {
  const { user, isLoaded, isSignedIn } = useUser();
  
  // Memoizar dados do plano para evitar recálculos desnecessários
  const planData = useMemo(() => {
    if (!isLoaded || !user) {
      return {
        plan: 'free',
        isPremium: false,
        isFree: true,
        isLoading: !isLoaded,
        isLoggedIn: false,
        displayName: 'Gratuito',
        canAccessPremium: false,
        upgradeRequired: true
      };
    }
    
    return {
      ...getUserPlanData(user),
      isLoading: false,
      isLoggedIn: isUserLoggedIn(user)
    };
  }, [user, isLoaded, isSignedIn]);
  
  // Função para verificar acesso a automação específica
  const canAccess = (automationId) => {
    if (!user) return false;
    return canAccessPremiumAutomation(user, automationId);
  };
  
  // Função para lidar com clique em automação
  const handleAutomationClick = (automationId, automationUrl) => {
    if (!user) {
      // Usuário não logado - redireciona para login
      window.location.href = '/sign-in';
      return;
    }
    
    handlePremiumClick(user, automationId, automationUrl);
  };
  
  // Função para gerar URL de upgrade
  const getUpgradeUrl = (automationId, reason) => {
    return generateUpgradeUrl(automationId, reason);
  };
  
  // Função para verificar se automação é premium
  const checkIfPremium = (automationId) => {
    return isAutomationPremium(automationId);
  };
  
  // Função para obter mensagem de upgrade
  const getUpgradeMsg = (automationId) => {
    return getUpgradeMessage(automationId);
  };
  
  // Função para redirecionar para upgrade
  const redirectToUpgrade = (automationId, reason = 'manual') => {
    const upgradeUrl = generateUpgradeUrl(automationId, reason);
    window.location.href = upgradeUrl;
  };
  
  return {
    // Dados do plano
    ...planData,
    user,
    
    // Funções utilitárias
    canAccess,
    handleAutomationClick,
    getUpgradeUrl,
    checkIfPremium,
    getUpgradeMsg,
    redirectToUpgrade,
    
    // Estados
    isLoaded,
    isSignedIn
  };
};

/**
 * Hook específico para verificação rápida de premium
 * @returns {boolean} - true se é premium, false se não é
 */
export const useIsPremium = () => {
  const { isPremium, isLoading } = useUserPlan();
  return { isPremium, isLoading };
};

/**
 * Hook para verificação de acesso a automação específica
 * @param {string} automationId - ID da automação
 * @returns {Object} - Objeto com dados de acesso
 */
export const useAutomationAccess = (automationId) => {
  const { 
    canAccess, 
    isPremium, 
    isLoading, 
    isLoggedIn,
    handleAutomationClick,
    getUpgradeUrl,
    getUpgradeMsg,
    checkIfPremium
  } = useUserPlan();
  
  const hasAccess = canAccess(automationId);
  const isPremiumAutomation = checkIfPremium(automationId);
  const upgradeUrl = getUpgradeUrl(automationId, 'automation_access');
  const upgradeMessage = getUpgradeMsg(automationId);
  
  const executeAutomation = (automationUrl) => {
    handleAutomationClick(automationId, automationUrl);
  };
  
  return {
    hasAccess,
    isPremiumAutomation,
    isPremium,
    isLoading,
    isLoggedIn,
    upgradeUrl,
    upgradeMessage,
    executeAutomation,
    canExecute: hasAccess || !isPremiumAutomation,
    needsUpgrade: isPremiumAutomation && !isPremium
  };
};

/**
 * Hook para dados do usuário com verificação de plano
 * @returns {Object} - Dados completos do usuário e plano
 */
export const useUserWithPlan = () => {
  const { user, isLoaded, isSignedIn } = useUser();
  const planData = useUserPlan();
  
  return {
    user,
    isLoaded,
    isSignedIn,
    ...planData
  };
};

