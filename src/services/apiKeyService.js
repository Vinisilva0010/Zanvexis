/**
 * API Key Service - Sistema completo de gerenciamento de chaves de API
 * Para autenticação de automações premium no Vercel
 */

import crypto from 'crypto';
import { checkUserPlan } from '../utils/planVerification';

// Simulação de banco de dados (em produção, usar um banco real)
// Esta estrutura deve ser substituída por um banco de dados real
const API_KEYS_STORAGE = new Map();
const USAGE_LOGS = [];

/**
 * Gera uma nova API Key única para o usuário
 * @param {string} userId - ID do usuário do Clerk
 * @param {Object} userMetadata - Metadata do usuário para verificações extras
 * @returns {string} - API Key gerada no formato zx_${userId}_${timestamp}_${random}
 */
export const generateApiKey = (userId, userMetadata = {}) => {
  try {
    console.log('🔑 Gerando nova API Key para usuário:', userId);
    
    // Verificar se usuário já tem uma key e revogar
    const existingKey = getUserApiKey(userId);
    if (existingKey) {
      console.log('⚠️ Usuário já tem API Key, revogando a anterior');
      revokeApiKey(userId);
    }
    
    // Gerar components da chave
    const timestamp = Date.now();
    const randomBytes = crypto.randomBytes(8).toString('hex');
    const apiKey = `zx_${userId}_${timestamp}_${randomBytes}`;
    
    // Verificar unicidade (muito raro conflito, mas garantir)
    if (API_KEYS_STORAGE.has(apiKey)) {
      console.log('🔄 Colisão de chave detectada, gerando nova...');
      return generateApiKey(userId, userMetadata); // Recursão para gerar nova
    }
    
    // Dados da chave
    const keyData = {
      apiKey,
      userId,
      createdAt: new Date().toISOString(),
      lastUsed: null,
      usageCount: 0,
      isActive: true,
      metadata: {
        userAgent: userMetadata.userAgent || 'Unknown',
        ipAddress: userMetadata.ipAddress || 'Unknown',
        ...userMetadata
      }
    };
    
    // Salvar na storage
    API_KEYS_STORAGE.set(apiKey, keyData);
    
    // Log da criação
    logKeyUsage(apiKey, 'KEY_CREATED', {
      userId,
      timestamp: new Date().toISOString()
    });
    
    console.log('✅ API Key gerada com sucesso:', apiKey.substring(0, 20) + '...');
    return apiKey;
    
  } catch (error) {
    console.error('❌ Erro ao gerar API Key:', error);
    throw new Error('Falha ao gerar API Key');
  }
};

/**
 * Valida uma API Key e retorna informações do usuário
 * @param {string} apiKey - Chave de API para validar
 * @returns {Object|null} - Dados da validação ou null se inválida
 */
export const validateApiKey = (apiKey) => {
  try {
    console.log('🔍 Validando API Key:', apiKey ? apiKey.substring(0, 20) + '...' : 'undefined');
    
    if (!apiKey || typeof apiKey !== 'string') {
      console.log('❌ API Key inválida ou não fornecida');
      return { valid: false, reason: 'Invalid format' };
    }
    
    // Verificar formato esperado
    if (!apiKey.startsWith('zx_')) {
      console.log('❌ API Key não tem formato Zanvexis');
      return { valid: false, reason: 'Invalid prefix' };
    }
    
    // Buscar dados da chave
    const keyData = API_KEYS_STORAGE.get(apiKey);
    if (!keyData) {
      console.log('❌ API Key não encontrada no sistema');
      return { valid: false, reason: 'Key not found' };
    }
    
    // Verificar se está ativa
    if (!keyData.isActive) {
      console.log('❌ API Key foi revogada');
      return { valid: false, reason: 'Key revoked' };
    }
    
    // Atualizar último uso
    keyData.lastUsed = new Date().toISOString();
    keyData.usageCount += 1;
    API_KEYS_STORAGE.set(apiKey, keyData);
    
    // Log do uso
    logKeyUsage(apiKey, 'KEY_USED', {
      userId: keyData.userId,
      usageCount: keyData.usageCount
    });
    
    console.log('✅ API Key válida para usuário:', keyData.userId);
    
    return {
      valid: true,
      userId: keyData.userId,
      keyCreated: keyData.createdAt,
      lastUsed: keyData.lastUsed,
      usageCount: keyData.usageCount,
      metadata: keyData.metadata
    };
    
  } catch (error) {
    console.error('❌ Erro ao validar API Key:', error);
    return { valid: false, reason: 'Validation error' };
  }
};

/**
 * Obtém dados do usuário pela API Key
 * @param {string} apiKey - Chave de API
 * @returns {Object|null} - Dados do usuário ou null
 */
export const getUserByApiKey = async (apiKey) => {
  try {
    const validation = validateApiKey(apiKey);
    
    if (!validation.valid) {
      return null;
    }
    
    // Em produção, buscar dados completos do usuário no banco
    // Por agora, retornar dados básicos da key
    const keyData = API_KEYS_STORAGE.get(apiKey);
    
    return {
      userId: keyData.userId,
      apiKey: apiKey,
      keyCreated: keyData.createdAt,
      lastUsed: keyData.lastUsed,
      usageCount: keyData.usageCount,
      isActive: keyData.isActive
    };
    
  } catch (error) {
    console.error('❌ Erro ao buscar usuário por API Key:', error);
    return null;
  }
};

/**
 * Revoga a API Key de um usuário
 * @param {string} userId - ID do usuário
 * @returns {boolean} - true se revogada com sucesso
 */
export const revokeApiKey = (userId) => {
  try {
    console.log('🗑️ Revogando API Key do usuário:', userId);
    
    // Encontrar a key do usuário
    let userApiKey = null;
    for (const [key, data] of API_KEYS_STORAGE.entries()) {
      if (data.userId === userId && data.isActive) {
        userApiKey = key;
        break;
      }
    }
    
    if (!userApiKey) {
      console.log('⚠️ Nenhuma API Key ativa encontrada para o usuário');
      return false;
    }
    
    // Marcar como inativa ao invés de deletar (para auditoria)
    const keyData = API_KEYS_STORAGE.get(userApiKey);
    keyData.isActive = false;
    keyData.revokedAt = new Date().toISOString();
    API_KEYS_STORAGE.set(userApiKey, keyData);
    
    // Log da revogação
    logKeyUsage(userApiKey, 'KEY_REVOKED', {
      userId,
      revokedAt: keyData.revokedAt
    });
    
    console.log('✅ API Key revogada com sucesso');
    return true;
    
  } catch (error) {
    console.error('❌ Erro ao revogar API Key:', error);
    return false;
  }
};

/**
 * Obtém a API Key ativa de um usuário
 * @param {string} userId - ID do usuário
 * @returns {string|null} - API Key ou null se não existir
 */
export const getUserApiKey = (userId) => {
  try {
    for (const [key, data] of API_KEYS_STORAGE.entries()) {
      if (data.userId === userId && data.isActive) {
        return key;
      }
    }
    return null;
  } catch (error) {
    console.error('❌ Erro ao buscar API Key do usuário:', error);
    return null;
  }
};

/**
 * Gera uma chave única garantindo não haver duplicatas
 * @param {string} userId - ID do usuário
 * @param {number} maxAttempts - Máximo de tentativas
 * @returns {string} - Chave única gerada
 */
export const generateUniqueKey = (userId, maxAttempts = 5) => {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const timestamp = Date.now() + attempt; // Pequena variação no timestamp
    const randomBytes = crypto.randomBytes(12).toString('hex'); // Mais bytes para maior entropia
    const apiKey = `zx_${userId}_${timestamp}_${randomBytes}`;
    
    if (!API_KEYS_STORAGE.has(apiKey)) {
      return apiKey;
    }
    
    console.log(`🔄 Tentativa ${attempt} de gerar chave única...`);
  }
  
  throw new Error('Não foi possível gerar chave única após várias tentativas');
};

/**
 * Registra logs de uso das API Keys para auditoria
 * @param {string} apiKey - Chave de API
 * @param {string} action - Ação realizada
 * @param {Object} metadata - Dados adicionais
 */
export const logKeyUsage = (apiKey, action, metadata = {}) => {
  try {
    const logEntry = {
      timestamp: new Date().toISOString(),
      apiKey: apiKey ? apiKey.substring(0, 20) + '...' : 'unknown', // Não logar chave completa
      action,
      metadata,
      id: crypto.randomBytes(4).toString('hex')
    };
    
    USAGE_LOGS.push(logEntry);
    
    // Manter apenas últimos 1000 logs em memória
    if (USAGE_LOGS.length > 1000) {
      USAGE_LOGS.splice(0, USAGE_LOGS.length - 1000);
    }
    
    console.log(`📝 Log de uso registrado: ${action}`, logEntry);
    
  } catch (error) {
    console.error('❌ Erro ao registrar log:', error);
  }
};

/**
 * Obtém estatísticas de uso das API Keys
 * @param {string} userId - ID do usuário (opcional)
 * @returns {Object} - Estatísticas de uso
 */
export const getUsageStats = (userId = null) => {
  try {
    const stats = {
      totalKeys: 0,
      activeKeys: 0,
      revokedKeys: 0,
      totalUsage: 0,
      recentLogs: []
    };
    
    // Contar chaves
    for (const [key, data] of API_KEYS_STORAGE.entries()) {
      if (userId && data.userId !== userId) continue;
      
      stats.totalKeys++;
      if (data.isActive) {
        stats.activeKeys++;
        stats.totalUsage += data.usageCount;
      } else {
        stats.revokedKeys++;
      }
    }
    
    // Logs recentes
    stats.recentLogs = USAGE_LOGS
      .filter(log => !userId || log.metadata.userId === userId)
      .slice(-10);
    
    return stats;
    
  } catch (error) {
    console.error('❌ Erro ao obter estatísticas:', error);
    return null;
  }
};

/**
 * Valida API Key com informações completas de premium
 * @param {string} apiKey - Chave de API
 * @param {Object} user - Dados do usuário (opcional para cache)
 * @returns {Object} - Validação completa com status premium
 */
export const validateApiKeyWithPremium = async (apiKey, user = null) => {
  try {
    console.log('🔐 Validação completa de API Key com verificação premium');
    
    const basicValidation = validateApiKey(apiKey);
    if (!basicValidation.valid) {
      return {
        valid: false,
        isPremium: false,
        reason: basicValidation.reason
      };
    }
    
    // Se não foi passado usuário, buscar pelos dados da key
    if (!user) {
      // Em produção, buscar usuário completo do banco de dados
      // Por agora, simular dados básicos
      user = {
        id: basicValidation.userId,
        publicMetadata: { plan: 'premium' } // Simular - em produção vem do banco
      };
    }
    
    // Verificar se é premium usando a função existente
    const userPlan = checkUserPlan(user);
    const isPremium = userPlan === 'premium';
    
    // Calcular expiração (exemplo: 30 dias da criação)
    const keyCreated = new Date(basicValidation.keyCreated);
    const planExpiry = new Date(keyCreated);
    planExpiry.setDate(planExpiry.getDate() + 30);
    
    // Requests restantes (exemplo: 10000 por mês)
    const monthlyLimit = 10000;
    const currentUsage = basicValidation.usageCount;
    const remainingRequests = Math.max(0, monthlyLimit - currentUsage);
    
    const result = {
      valid: true,
      isPremium,
      userId: basicValidation.userId,
      planExpiry: planExpiry.toISOString().split('T')[0], // Formato YYYY-MM-DD
      keyCreated: basicValidation.keyCreated.split('T')[0],
      remainingRequests,
      usageCount: currentUsage,
      monthlyLimit,
      lastUsed: basicValidation.lastUsed
    };
    
    console.log('✅ Validação premium completa:', { 
      valid: result.valid, 
      isPremium: result.isPremium,
      remainingRequests: result.remainingRequests 
    });
    
    return result;
    
  } catch (error) {
    console.error('❌ Erro na validação premium:', error);
    return {
      valid: false,
      isPremium: false,
      reason: 'Premium validation error'
    };
  }
};

// Função utilitária para limpar dados antigos (deve ser executada periodicamente)
export const cleanupOldData = (daysOld = 90) => {
  try {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysOld);
    
    let removed = 0;
    for (const [key, data] of API_KEYS_STORAGE.entries()) {
      const keyDate = new Date(data.createdAt);
      if (!data.isActive && keyDate < cutoffDate) {
        API_KEYS_STORAGE.delete(key);
        removed++;
      }
    }
    
    console.log(`🧹 Limpeza concluída: ${removed} chaves antigas removidas`);
    return removed;
    
  } catch (error) {
    console.error('❌ Erro na limpeza:', error);
    return 0;
  }
};

export default {
  generateApiKey,
  validateApiKey,
  getUserByApiKey,
  revokeApiKey,
  getUserApiKey,
  generateUniqueKey,
  logKeyUsage,
  getUsageStats,
  validateApiKeyWithPremium,
  cleanupOldData
};


