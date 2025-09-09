/**
 * EXEMPLOS DE USO - Sistema de API Keys
 * Demonstra como usar o sistema completo de API Keys
 */

import { useState } from 'react';
import { useApiKey, useApiKeyUsage, useApiKeyStatus } from '../hooks/useApiKey';
import { Copy, Key, RefreshCw, Trash2, Eye, EyeOff, CheckCircle, AlertTriangle } from 'lucide-react';

// ====== EXEMPLO 1: Dashboard de API Key ======
function ApiKeyDashboard() {
  const {
    apiKey,
    keyInfo,
    hasApiKey,
    loading,
    error,
    generateApiKey,
    regenerateApiKey,
    revokeApiKey,
    copyApiKey
  } = useApiKey();

  const {
    usageCount,
    remainingRequests,
    monthlyLimit,
    usagePercentage,
    hasLimitWarning
  } = useApiKeyUsage();

  const {
    status,
    statusColor,
    statusMessage
  } = useApiKeyStatus();

  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyApiKey();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatApiKey = (key) => {
    if (!key) return '';
    if (showKey) return key;
    return key.substring(0, 12) + '••••••••••••••••••••';
  };

  if (loading) {
    return (
      <div className="cyber-card animate-pulse">
        <div className="h-6 bg-dark-bg/50 rounded mb-4"></div>
        <div className="h-4 bg-dark-bg/50 rounded mb-2"></div>
        <div className="h-10 bg-dark-bg/50 rounded"></div>
      </div>
    );
  }

  return (
    <div className="cyber-card">
      <div className="flex items-center gap-3 mb-6">
        <Key className="h-6 w-6 text-cyber-blue" />
        <h2 className="text-xl font-cyber font-bold text-white">
          Gerenciar API Key
        </h2>
        <div className={`px-3 py-1 rounded-full text-xs font-tech ${
          statusColor === 'green' ? 'bg-cyber-green/20 text-cyber-green' :
          statusColor === 'red' ? 'bg-red-500/20 text-red-400' :
          'bg-gray-500/20 text-gray-400'
        }`}>
          {statusMessage}
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {hasApiKey ? (
        <div className="space-y-6">
          {/* API Key Display */}
          <div>
            <label className="block text-sm font-tech text-gray-300 mb-2">
              Sua API Key:
            </label>
            <div className="flex items-center gap-2">
              <div className="flex-1 cyber-input font-mono text-sm">
                {formatApiKey(apiKey)}
              </div>
              <button
                onClick={() => setShowKey(!showKey)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                title={showKey ? 'Ocultar' : 'Mostrar'}
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
              <button
                onClick={handleCopy}
                className="p-2 text-gray-400 hover:text-cyber-blue transition-colors"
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

          {/* Informações da Key */}
          {keyInfo && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-gray-400 font-tech">Criada em:</span>
                <p className="text-sm text-white font-tech">
                  {new Date(keyInfo.created).toLocaleDateString('pt-BR')}
                </p>
              </div>
              <div>
                <span className="text-xs text-gray-400 font-tech">Último uso:</span>
                <p className="text-sm text-white font-tech">
                  {keyInfo.lastUsed 
                    ? new Date(keyInfo.lastUsed).toLocaleDateString('pt-BR')
                    : 'Nunca usada'
                  }
                </p>
              </div>
            </div>
          )}

          {/* Uso da API */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-tech text-gray-300">Uso mensal:</span>
              <span className="text-sm font-tech text-white">
                {usageCount.toLocaleString()} / {monthlyLimit.toLocaleString()}
              </span>
            </div>
            <div className="w-full bg-dark-bg rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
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

          {/* Ações */}
          <div className="flex gap-3">
            <button
              onClick={regenerateApiKey}
              className="cyber-button flex items-center gap-2"
              disabled={loading}
            >
              <RefreshCw className="h-4 w-4" />
              <span>Regenerar</span>
            </button>
            <button
              onClick={revokeApiKey}
              className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 font-tech rounded-lg transition-colors flex items-center gap-2"
              disabled={loading}
            >
              <Trash2 className="h-4 w-4" />
              <span>Revogar</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-6">
          <Key className="h-12 w-12 text-gray-500 mx-auto mb-4" />
          <p className="text-gray-400 font-tech mb-4">
            Você ainda não possui uma API Key. Gere uma para acessar as automações premium.
          </p>
          <button
            onClick={generateApiKey}
            className="cyber-button-glow"
            disabled={loading}
          >
            Gerar API Key
          </button>
        </div>
      )}
    </div>
  );
}

// ====== EXEMPLO 2: Validador de API Key ======
function ApiKeyValidator() {
  const { validateApiKey } = useApiKey();
  const [testKey, setTestKey] = useState('');
  const [validationResult, setValidationResult] = useState(null);
  const [testing, setTesting] = useState(false);

  const handleValidate = async () => {
    if (!testKey.trim()) return;
    
    setTesting(true);
    const result = await validateApiKey(testKey);
    setValidationResult(result);
    setTesting(false);
  };

  return (
    <div className="cyber-card">
      <h3 className="text-lg font-cyber font-bold text-white mb-4">
        🔍 Testar API Key
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-tech text-gray-300 mb-2">
            API Key para testar:
          </label>
          <input
            type="text"
            value={testKey}
            onChange={(e) => setTestKey(e.target.value)}
            placeholder="zx_user123_1234567890_abcdef"
            className="cyber-input w-full font-mono text-sm"
          />
        </div>

        <button
          onClick={handleValidate}
          disabled={!testKey.trim() || testing}
          className="cyber-button w-full"
        >
          {testing ? 'Validando...' : 'Validar API Key'}
        </button>

        {validationResult && (
          <div className={`p-4 rounded-lg border ${
            validationResult.valid 
              ? 'bg-cyber-green/10 border-cyber-green/30 text-cyber-green'
              : 'bg-red-500/10 border-red-500/30 text-red-400'
          }`}>
            <h4 className="font-tech font-semibold mb-2">
              {validationResult.valid ? '✅ Válida' : '❌ Inválida'}
            </h4>
            
            {validationResult.valid ? (
              <div className="text-sm space-y-1">
                <p>🎭 Premium: {validationResult.isPremium ? 'Sim' : 'Não'}</p>
                <p>👤 User ID: {validationResult.userId}</p>
                <p>📅 Expira em: {validationResult.planExpiry}</p>
                <p>🔢 Requests restantes: {validationResult.remainingRequests}</p>
                <p>📊 Uso total: {validationResult.usageCount}</p>
              </div>
            ) : (
              <p className="text-sm">
                Motivo: {validationResult.reason || validationResult.error}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ====== EXEMPLO 3: Integração com Automação ======
function AutomationWithApiKey({ automationId, automationName }) {
  const { apiKey, hasApiKey } = useApiKey();
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const testAutomation = async () => {
    if (!hasApiKey) return;
    
    setTesting(true);
    setTestResult(null);

    try {
      // Simular chamada para automação no Vercel
      const response = await fetch(`/api/validate-key/${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          automationId,
          action: 'test_access',
          metadata: {
            source: 'frontend_test',
            timestamp: new Date().toISOString()
          }
        })
      });

      const result = await response.json();
      setTestResult(result);

    } catch (error) {
      setTestResult({
        valid: false,
        error: error.message
      });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="cyber-card">
      <h3 className="text-lg font-cyber font-bold text-white mb-4">
        🚀 {automationName}
      </h3>
      
      {hasApiKey ? (
        <div className="space-y-4">
          <p className="text-sm text-gray-400 font-tech">
            Testar acesso à automação com sua API Key atual.
          </p>
          
          <button
            onClick={testAutomation}
            disabled={testing}
            className="cyber-button w-full"
          >
            {testing ? 'Testando...' : 'Testar Acesso'}
          </button>

          {testResult && (
            <div className={`p-3 rounded-lg text-sm ${
              testResult.valid && testResult.automation?.authorized
                ? 'bg-cyber-green/10 text-cyber-green'
                : 'bg-red-500/10 text-red-400'
            }`}>
              {testResult.valid && testResult.automation?.authorized ? (
                <div>
                  <p className="font-semibold">✅ Acesso autorizado!</p>
                  <p>Sua automação pode ser executada normalmente.</p>
                </div>
              ) : (
                <div>
                  <p className="font-semibold">❌ Acesso negado</p>
                  <p>{testResult.error || 'Upgrade para Premium necessário'}</p>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-gray-400 font-tech mb-3">
            Gere uma API Key para testar esta automação.
          </p>
          <p className="text-xs text-gray-500">
            ID da automação: {automationId}
          </p>
        </div>
      )}
    </div>
  );
}

// ====== EXEMPLO 4: Componente Principal de Demo ======
export default function ApiKeyDemo() {
  return (
    <div className="min-h-screen bg-dark-bg p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-cyber font-bold text-white mb-4">
            🔑 Sistema de API Keys
          </h1>
          <p className="text-gray-400 font-tech">
            Demonstração completa do gerenciamento de API Keys
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <ApiKeyDashboard />
            <ApiKeyValidator />
          </div>
          
          <div className="space-y-6">
            <AutomationWithApiKey 
              automationId="analytics-pro"
              automationName="Analytics Pro"
            />
            <AutomationWithApiKey 
              automationId="chatbot-ia"
              automationName="Chatbot IA"
            />
          </div>
        </div>

        {/* Instruções de uso */}
        <div className="cyber-card">
          <h3 className="text-lg font-cyber font-bold text-white mb-4">
            📚 Como usar as API Keys
          </h3>
          
          <div className="space-y-4 text-sm font-tech text-gray-300">
            <div>
              <h4 className="text-cyber-blue font-semibold mb-2">1. Gerar API Key:</h4>
              <p>Usuários Premium podem gerar uma API Key única no dashboard.</p>
            </div>
            
            <div>
              <h4 className="text-cyber-blue font-semibold mb-2">2. Usar em Automações:</h4>
              <p>Incluir a chave nos parâmetros: <code className="bg-dark-bg px-2 py-1 rounded">?token=sua_api_key</code></p>
            </div>
            
            <div>
              <h4 className="text-cyber-blue font-semibold mb-2">3. Validação no Vercel:</h4>
              <p>Automações fazem GET para: <code className="bg-dark-bg px-2 py-1 rounded">/api/validate-key/[apiKey]</code></p>
            </div>
            
            <div>
              <h4 className="text-cyber-blue font-semibold mb-2">4. Resposta da Validação:</h4>
              <pre className="bg-dark-bg p-3 rounded text-xs overflow-x-auto">
{`{
  "valid": true,
  "isPremium": true,
  "userId": "user_xxx",
  "remainingRequests": 9847
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


