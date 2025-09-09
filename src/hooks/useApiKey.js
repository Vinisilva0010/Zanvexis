/**
 * Hook para gerenciamento de API Keys no frontend
 * Integra com as rotas da API e sistema de usuário existente
 */

import { useState, useEffect, useCallback } from 'react';
import { useUser } from '@clerk/nextjs';
import { useUserPlan } from './useUserPlan';

/**
 * Hook principal para gerenciamento de API Keys
 * @returns {Object} - Estado e funções para gerenciar API Keys
 */
export const useApiKey = () => {
  const { user, isLoaded } = useUser();
  const { isPremium, isLoading: planLoading } = useUserPlan();
  
  // Estados
  const [apiKey, setApiKey] = useState(null);
  const [keyInfo, setKeyInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasApiKey, setHasApiKey] = useState(false);

  // Limpar erro após um tempo
  useEffect(() => {
    if (error) {
      const timeout = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timeout);
    }
  }, [error]);

  /**
   * Buscar API Key atual do usuário
   */
  const fetchApiKey = useCallback(async () => {
    if (!isPremium || !isLoaded) return;
    
    setLoading(true);
    setError(null);
    
    try {
      console.log('🔑 Buscando API Key do usuário...');
      
      const response = await fetch('/api/user/api-key', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao buscar API Key');
      }

      if (data.hasApiKey) {
        setApiKey(data.apiKey);
        setKeyInfo(data.keyInfo);
        setHasApiKey(true);
        console.log('✅ API Key carregada com sucesso');
      } else {
        setApiKey(null);
        setKeyInfo(null);
        setHasApiKey(false);
        console.log('📝 Usuário não possui API Key');
      }

    } catch (err) {
      console.error('❌ Erro ao buscar API Key:', err);
      setError(err.message);
      setApiKey(null);
      setKeyInfo(null);
      setHasApiKey(false);
    } finally {
      setLoading(false);
    }
  }, [isPremium, isLoaded]);

  /**
   * Gerar nova API Key
   */
  const generateApiKey = useCallback(async () => {
    if (!isPremium) {
      setError('API Key disponível apenas para usuários Premium');
      return false;
    }

    setLoading(true);
    setError(null);

    try {
      console.log('🔄 Gerando nova API Key...');
      
      const response = await fetch('/api/user/api-key', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao gerar API Key');
      }

      setApiKey(data.apiKey);
      setKeyInfo(data.keyInfo);
      setHasApiKey(true);
      
      console.log('✅ Nova API Key gerada com sucesso');
      return true;

    } catch (err) {
      console.error('❌ Erro ao gerar API Key:', err);
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, [isPremium]);

  /**
   * Regenerar API Key (revoga a atual e cria nova)
   */
  const regenerateApiKey = useCallback(async () => {
    if (!hasApiKey) {
      return generateApiKey();
    }

    const confirmRegenerate = window.confirm(
      'Tem certeza que deseja regenerar sua API Key? A chave atual será revogada e todas as automações que a usam pararão de funcionar.'
    );

    if (!confirmRegenerate) {
      return false;
    }

    return generateApiKey();
  }, [hasApiKey, generateApiKey]);

  /**
   * Revogar API Key atual
   */
  const revokeApiKey = useCallback(async () => {
    if (!hasApiKey) {
      setError('Nenhuma API Key para revogar');
      return false;
    }

    const confirmRevoke = window.confirm(
      'Tem certeza que deseja revogar sua API Key? Todas as automações que a usam pararão de funcionar.'
    );

    if (!confirmRevoke) {
      return false;
    }

    setLoading(true);
    setError(null);

    try {
      console.log('🗑️ Revogando API Key...');
      
      const response = await fetch('/api/user/api-key', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao revogar API Key');
      }

      setApiKey(null);
      setKeyInfo(null);
      setHasApiKey(false);
      
      console.log('✅ API Key revogada com sucesso');
      return true;

    } catch (err) {
      console.error('❌ Erro ao revogar API Key:', err);
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, [hasApiKey]);

  /**
   * Copiar API Key para clipboard
   */
  const copyApiKey = useCallback(async () => {
    if (!apiKey) {
      setError('Nenhuma API Key para copiar');
      return false;
    }

    try {
      await navigator.clipboard.writeText(apiKey);
      console.log('📋 API Key copiada para clipboard');
      return true;
    } catch (err) {
      console.error('❌ Erro ao copiar API Key:', err);
      setError('Erro ao copiar API Key');
      return false;
    }
  }, [apiKey]);

  /**
   * Validar API Key (teste)
   */
  const validateApiKey = useCallback(async (keyToValidate = null) => {
    const targetKey = keyToValidate || apiKey;
    
    if (!targetKey) {
      setError('Nenhuma API Key para validar');
      return null;
    }

    try {
      console.log('🔍 Validando API Key...');
      
      const response = await fetch(`/api/validate-key/${targetKey}`, {
        method: 'GET',
      });

      const data = await response.json();
      
      console.log('📊 Resultado da validação:', data);
      return data;

    } catch (err) {
      console.error('❌ Erro ao validar API Key:', err);
      setError('Erro ao validar API Key');
      return null;
    }
  }, [apiKey]);

  // Carregar API Key automaticamente quando componente monta
  useEffect(() => {
    if (isLoaded && isPremium && !planLoading) {
      fetchApiKey();
    }
  }, [isLoaded, isPremium, planLoading, fetchApiKey]);

  // Calcular dados derivados
  const isExpired = keyInfo && keyInfo.planExpiry 
    ? new Date(keyInfo.planExpiry) < new Date() 
    : false;

  const usagePercentage = keyInfo && keyInfo.monthlyLimit 
    ? (keyInfo.usageCount / keyInfo.monthlyLimit) * 100 
    : 0;

  return {
    // Estado
    apiKey,
    keyInfo,
    hasApiKey,
    loading,
    error,
    isPremium,
    isExpired,
    usagePercentage,

    // Ações
    fetchApiKey,
    generateApiKey,
    regenerateApiKey,
    revokeApiKey,
    copyApiKey,
    validateApiKey,

    // Utilitários
    isLoaded: isLoaded && !planLoading,
    canManageKeys: isPremium && isLoaded
  };
};

/**
 * Hook simplificado para apenas obter a API Key
 * @returns {string|null} - API Key atual ou null
 */
export const useCurrentApiKey = () => {
  const { apiKey, hasApiKey, loading } = useApiKey();
  return { apiKey, hasApiKey, loading };
};

/**
 * Hook para monitorar uso da API Key
 * @returns {Object} - Informações de uso
 */
export const useApiKeyUsage = () => {
  const { keyInfo, hasApiKey, loading } = useApiKey();
  
  if (!hasApiKey || !keyInfo) {
    return {
      usageCount: 0,
      remainingRequests: 0,
      monthlyLimit: 0,
      usagePercentage: 0,
      hasLimitWarning: false,
      loading
    };
  }

  const usagePercentage = (keyInfo.usageCount / keyInfo.monthlyLimit) * 100;
  const hasLimitWarning = usagePercentage > 80; // Aviso quando usar mais de 80%

  return {
    usageCount: keyInfo.usageCount,
    remainingRequests: keyInfo.remainingRequests,
    monthlyLimit: keyInfo.monthlyLimit,
    usagePercentage: Math.round(usagePercentage),
    hasLimitWarning,
    lastUsed: keyInfo.lastUsed,
    loading
  };
};

/**
 * Hook para status da API Key
 * @returns {Object} - Status da chave
 */
export const useApiKeyStatus = () => {
  const { hasApiKey, keyInfo, isExpired, loading, error } = useApiKey();
  
  let status = 'none';
  let statusColor = 'gray';
  let statusMessage = 'Nenhuma API Key';

  if (loading) {
    status = 'loading';
    statusMessage = 'Carregando...';
  } else if (error) {
    status = 'error';
    statusColor = 'red';
    statusMessage = error;
  } else if (!hasApiKey) {
    status = 'none';
    statusColor = 'gray';
    statusMessage = 'Nenhuma API Key gerada';
  } else if (isExpired) {
    status = 'expired';
    statusColor = 'red';
    statusMessage = 'API Key expirada';
  } else {
    status = 'active';
    statusColor = 'green';
    statusMessage = 'API Key ativa';
  }

  return {
    status,
    statusColor,
    statusMessage,
    hasApiKey,
    isExpired,
    loading,
    error
  };
};

export default useApiKey;


