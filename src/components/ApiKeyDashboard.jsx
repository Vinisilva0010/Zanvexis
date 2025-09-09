/**
 * ApiKeyDashboard - Componente para gerenciamento de API Keys
 * Para usuários Premium gerenciarem suas chaves de automação
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Key, 
  Copy, 
  Eye, 
  EyeOff, 
  RefreshCw, 
  Trash2, 
  CheckCircle, 
  AlertTriangle, 
  Zap,
  BarChart3,
  ExternalLink,
  Shield,
  Clock,
  TrendingUp,
  AlertCircle,
  Sparkles,
  Code,
  BookOpen
} from 'lucide-react';
import { useApiKey, useApiKeyUsage, useApiKeyStatus } from '../hooks/useApiKey';
import { useUserPlan } from '../hooks/useUserPlan';

const ApiKeyDashboard = () => {
  const {
    apiKey,
    keyInfo,
    hasApiKey,
    loading,
    error,
    generateApiKey,
    regenerateApiKey,
    revokeApiKey,
    copyApiKey,
    validateApiKey
  } = useApiKey();

  const {
    usageCount,
    remainingRequests,
    monthlyLimit,
    usagePercentage,
    hasLimitWarning,
    lastUsed
  } = useApiKeyUsage();

  const {
    status,
    statusColor,
    statusMessage
  } = useApiKeyStatus();

  const { isPremium } = useUserPlan();

  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [actionLoading, setActionLoading] = useState('');

  // Formatar API Key para exibição
  const formatApiKey = (key) => {
    if (!key) return '';
    if (showKey) return key;
    return key.substring(0, 12) + '••••••••••••••••••••••••••••••••';
  };

  // Copiar API Key
  const handleCopy = async () => {
    const success = await copyApiKey();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Gerar nova API Key
  const handleGenerate = async () => {
    setActionLoading('generate');
    await generateApiKey();
    setActionLoading('');
  };

  // Regenerar API Key
  const handleRegenerate = async () => {
    setActionLoading('regenerate');
    await regenerateApiKey();
    setActionLoading('');
  };

  // Revogar API Key
  const handleRevoke = async () => {
    setActionLoading('revoke');
    await revokeApiKey();
    setActionLoading('');
  };

  // Se não é premium, mostrar upgrade
  if (!isPremium) {
    return (
      <div className="cyber-card text-center py-8">
        <div className="mb-6">
          <div className="inline-flex p-4 bg-cyber-purple/20 rounded-full mb-4">
            <Key className="h-12 w-12 text-cyber-purple" />
          </div>
          <h3 className="text-xl font-cyber font-bold text-white mb-2">
            API Keys Premium
          </h3>
          <p className="text-gray-400 font-tech">
            Upgrade para Premium para gerar API Keys e acessar automações avançadas.
          </p>
        </div>
        <a
          href="/planos?reason=api_key&source=dashboard"
          className="cyber-button-glow inline-flex items-center gap-2"
        >
          <Sparkles className="h-4 w-4" />
          <span>Fazer Upgrade</span>
        </a>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="cyber-card">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-dark-bg/50 rounded mb-4"></div>
          <div className="h-4 bg-dark-bg/50 rounded mb-2"></div>
          <div className="h-10 bg-dark-bg/50 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-cyber font-bold text-white flex items-center gap-3">
            <Key className="h-6 w-6 text-cyber-blue" />
            Gerenciar API Key
          </h2>
          <p className="text-gray-400 font-tech mt-1">
            Suas chaves para automações premium
          </p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-tech ${
          statusColor === 'green' ? 'bg-cyber-green/20 text-cyber-green' :
          statusColor === 'red' ? 'bg-red-500/20 text-red-400' :
          'bg-gray-500/20 text-gray-400'
        }`}>
          {statusMessage}
        </div>
      </div>

      {/* Error Alert */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-500/20 border border-red-500/30 rounded-lg p-4"
          >
            <div className="flex items-center gap-2 text-red-400">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm font-tech">{error}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {hasApiKey ? (
        <div className="space-y-6">
          {/* API Key Display */}
          <div className="cyber-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-cyber font-bold text-white">
                Sua API Key
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-cyber-blue/10"
                  title={showKey ? 'Ocultar' : 'Mostrar'}
                >
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                <button
                  onClick={handleCopy}
                  className="p-2 text-gray-400 hover:text-cyber-blue transition-colors rounded-lg hover:bg-cyber-blue/10"
                  title="Copiar"
                >
                  {copied ? (
                    <CheckCircle className="h-4 w-4 text-cyber-green" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
            
            <div className="cyber-input font-mono text-sm text-gray-300 break-all mb-4">
              {formatApiKey(apiKey)}
            </div>

            {/* Key Info */}
            {keyInfo && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400 font-tech">Criada em:</span>
                  <p className="text-white font-tech font-semibold">
                    {new Date(keyInfo.created).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div>
                  <span className="text-gray-400 font-tech">Último uso:</span>
                  <p className="text-white font-tech font-semibold">
                    {lastUsed 
                      ? new Date(lastUsed).toLocaleDateString('pt-BR')
                      : 'Nunca usada'
                    }
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Usage Statistics */}
          <div className="cyber-card">
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="h-5 w-5 text-cyber-blue" />
              <h3 className="text-lg font-cyber font-bold text-white">
                Uso da API
              </h3>
            </div>

            <div className="space-y-4">
              {/* Usage Progress Bar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-tech text-gray-300">Requests este mês:</span>
                  <span className="text-sm font-tech text-white font-semibold">
                    {usageCount.toLocaleString()} / {monthlyLimit.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-dark-bg rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-300 ${
                      hasLimitWarning ? 'bg-red-500' : 'bg-cyber-blue'
                    }`}
                    style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                  />
                </div>
                {hasLimitWarning && (
                  <div className="flex items-center gap-2 mt-2 text-xs text-red-400">
                    <AlertTriangle className="h-3 w-3" />
                    <span>Atenção: Você está próximo do limite mensal</span>
                  </div>
                )}
              </div>

              {/* Usage Stats Grid */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-cyber font-bold text-cyber-blue">
                    {remainingRequests.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-400 font-tech">
                    Requests restantes
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-cyber font-bold text-cyber-green">
                    {usagePercentage}%
                  </div>
                  <div className="text-xs text-gray-400 font-tech">
                    Usado este mês
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-cyber font-bold text-cyber-purple">
                    {keyInfo?.usageCount || 0}
                  </div>
                  <div className="text-xs text-gray-400 font-tech">
                    Total de uses
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="cyber-card">
            <h3 className="text-lg font-cyber font-bold text-white mb-4">
              Ações da API Key
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleRegenerate}
                disabled={actionLoading === 'regenerate'}
                className="cyber-button flex items-center gap-2"
              >
                <RefreshCw className={`h-4 w-4 ${actionLoading === 'regenerate' ? 'animate-spin' : ''}`} />
                <span>Regenerar</span>
              </button>
              <button
                onClick={handleRevoke}
                disabled={actionLoading === 'revoke'}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 font-tech rounded-lg transition-colors flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" />
                <span>Revogar</span>
              </button>
            </div>
            <p className="text-xs text-gray-500 font-tech mt-3">
              ⚠️ Regenerar ou revogar fará com que automações que usam a chave atual parem de funcionar.
            </p>
          </div>

          {/* How to Use */}
          <div className="cyber-card">
            <div className="flex items-center gap-3 mb-4">
              <Code className="h-5 w-5 text-cyber-green" />
              <h3 className="text-lg font-cyber font-bold text-white">
                Como Usar
              </h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-tech font-semibold text-cyber-blue mb-2">
                  1. Nas Automações:
                </h4>
                <div className="bg-dark-bg/50 p-3 rounded-lg font-mono text-sm text-gray-300">
                  https://automacao.vercel.app/api/analytics?token={apiKey ? apiKey.substring(0, 20) + '...' : 'sua_api_key'}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-tech font-semibold text-cyber-blue mb-2">
                  2. Validação de Acesso:
                </h4>
                <div className="bg-dark-bg/50 p-3 rounded-lg font-mono text-sm text-gray-300">
                  GET /api/validate-key/[sua_api_key]
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href="/docs/api-keys"
                  className="cyber-button flex items-center gap-2 text-xs"
                >
                  <BookOpen className="h-3 w-3" />
                  <span>Documentação</span>
                </a>
                <a
                  href="/premium-dashboard"
                  className="cyber-button flex items-center gap-2 text-xs"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>Ver Automações</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* No API Key - Generate First Time */
        <div className="cyber-card text-center py-8">
          <div className="mb-6">
            <div className="inline-flex p-4 bg-cyber-blue/20 rounded-full mb-4">
              <Key className="h-12 w-12 text-cyber-blue" />
            </div>
            <h3 className="text-xl font-cyber font-bold text-white mb-2">
              Gerar API Key
            </h3>
            <p className="text-gray-400 font-tech max-w-md mx-auto">
              Você ainda não possui uma API Key. Gere uma para acessar as automações premium 
              com segurança e controle total.
            </p>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleGenerate}
              disabled={actionLoading === 'generate'}
              className="cyber-button-glow inline-flex items-center gap-2"
            >
              <Zap className={`h-4 w-4 ${actionLoading === 'generate' ? 'animate-pulse' : ''}`} />
              <span>
                {actionLoading === 'generate' ? 'Gerando...' : 'Gerar API Key'}
              </span>
            </button>

            <div className="text-xs text-gray-500 font-tech max-w-sm mx-auto">
              <div className="flex items-center gap-2 justify-center mb-1">
                <Shield className="h-3 w-3" />
                <span>Segura e criptografada</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <TrendingUp className="h-3 w-3" />
                <span>10.000 requests/mês incluídos</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApiKeyDashboard;

