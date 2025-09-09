'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Key, 
  Play, 
  CheckCircle, 
  XCircle, 
  Loader2,
  Copy,
  Eye,
  EyeOff
} from 'lucide-react'

export default function TestMiddlewarePage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [apiKey, setApiKey] = useState('zx_test_premium_valid')
  const [method, setMethod] = useState<'header' | 'query'>('query')
  const [showKey, setShowKey] = useState(true)

  const testCases = [
    {
      name: 'Usuário Premium Válido',
      key: 'zx_test_premium_valid',
      expected: 'success',
      description: 'Deve retornar sucesso com plano premium'
    },
    {
      name: 'Usuário Free Válido', 
      key: 'zx_test_free_valid',
      expected: 'success',
      description: 'Deve retornar sucesso com plano free'
    },
    {
      name: 'API Key Inválida',
      key: 'zx_test_invalid_123',
      expected: 'error',
      description: 'Deve retornar erro de API Key inválida'
    },
    {
      name: 'Sem API Key',
      key: '',
      expected: 'error', 
      description: 'Deve retornar erro de API Key necessária'
    }
  ]

  const testMiddleware = async (testApiKey: string = apiKey) => {
    setLoading(true)
    setResult(null)

    try {
      const url = '/api/test-middleware'
      const options: RequestInit = {
        method: 'GET',
        headers: {}
      }

      let finalUrl = url

      if (testApiKey) {
        if (method === 'header') {
          options.headers = {
            'x-api-key': testApiKey
          }
        } else {
          finalUrl = `${url}?token=${testApiKey}`
        }
      }

      console.log('🧪 Testando middleware:', { url: finalUrl, method, headers: options.headers })

      const response = await fetch(finalUrl, options)
      const data = await response.json()

      setResult({
        status: response.status,
        success: response.ok,
        data,
        url: finalUrl,
        method
      })

    } catch (error) {
      setResult({
        status: 0,
        success: false,
        data: { error: error instanceof Error ? error.message : 'Erro desconhecido' },
        url: '',
        method
      })
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="min-h-screen pt-20 bg-dark-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="p-3 bg-cyber-blue/20 rounded-full">
              <Key className="h-8 w-8 text-cyber-blue" />
            </div>
            <h1 className="text-4xl font-cyber font-bold text-white">
              Teste do <span className="text-cyber-blue">Middleware</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 font-tech">
            Teste o sistema de proteção de automações com API Keys
          </p>
        </motion.div>

        {/* Configuração do Teste */}
        <div className="cyber-card mb-8">
          <h2 className="text-xl font-cyber font-bold text-white mb-6">
            ⚙️ Configuração do Teste
          </h2>
          
          <div className="space-y-6">
            {/* API Key Input */}
            <div>
              <label className="block text-sm font-tech text-gray-300 mb-2">
                API Key para testar:
              </label>
              <div className="flex items-center gap-2">
                <div className="flex-1 relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="cyber-input w-full font-mono text-sm pr-20"
                    placeholder="zx_test_premium_valid"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                    <button
                      onClick={() => setShowKey(!showKey)}
                      className="p-1 text-gray-400 hover:text-white"
                    >
                      {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={() => copyToClipboard(apiKey)}
                      className="p-1 text-gray-400 hover:text-cyber-blue"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Método de envio */}
            <div>
              <label className="block text-sm font-tech text-gray-300 mb-2">
                Método de envio:
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="method"
                    value="query"
                    checked={method === 'query'}
                    onChange={(e) => setMethod(e.target.value as 'query')}
                    className="text-cyber-blue"
                  />
                  <span className="text-gray-300 font-tech">Query Parameter (?token=)</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="method"
                    value="header"
                    checked={method === 'header'}
                    onChange={(e) => setMethod(e.target.value as 'header')}
                    className="text-cyber-blue"
                  />
                  <span className="text-gray-300 font-tech">Header (x-api-key)</span>
                </label>
              </div>
            </div>

            {/* Botão de teste */}
            <button
              onClick={() => testMiddleware()}
              disabled={loading}
              className="cyber-button-glow w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Testando...</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>Testar Middleware</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Casos de Teste Rápidos */}
        <div className="cyber-card mb-8">
          <h2 className="text-xl font-cyber font-bold text-white mb-6">
            🚀 Testes Rápidos
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testCases.map((testCase, index) => (
              <button
                key={index}
                onClick={() => testMiddleware(testCase.key)}
                disabled={loading}
                className="cyber-button text-left p-4 h-auto"
              >
                <div className="font-semibold text-white mb-1">
                  {testCase.name}
                </div>
                <div className="text-xs text-gray-400 mb-2">
                  {testCase.description}
                </div>
                <div className="text-xs font-mono text-cyber-blue">
                  {testCase.key || '(sem chave)'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Resultado */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card"
          >
            <div className="flex items-center gap-3 mb-6">
              {result.success ? (
                <CheckCircle className="h-6 w-6 text-cyber-green" />
              ) : (
                <XCircle className="h-6 w-6 text-red-400" />
              )}
              <h2 className="text-xl font-cyber font-bold text-white">
                Resultado do Teste
              </h2>
              <div className={`px-3 py-1 rounded-full text-xs font-tech ${
                result.success 
                  ? 'bg-cyber-green/20 text-cyber-green' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {result.status}
              </div>
            </div>

            {/* Informações da requisição */}
            <div className="mb-6">
              <h3 className="text-sm font-tech font-semibold text-gray-300 mb-2">
                📡 Requisição:
              </h3>
              <div className="bg-dark-bg/50 p-3 rounded-lg font-mono text-sm">
                <div className="text-gray-400">URL:</div>
                <div className="text-cyber-blue break-all">{result.url}</div>
                {result.method === 'header' && (
                  <>
                    <div className="text-gray-400 mt-2">Header:</div>
                    <div className="text-cyber-blue">x-api-key: {apiKey.substring(0, 12)}...</div>
                  </>
                )}
              </div>
            </div>

            {/* Resposta */}
            <div>
              <h3 className="text-sm font-tech font-semibold text-gray-300 mb-2">
                📋 Resposta:
              </h3>
              <div className="bg-dark-bg/50 p-4 rounded-lg">
                <pre className="text-sm text-gray-300 whitespace-pre-wrap overflow-x-auto">
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </div>
            </div>

            {/* Análise */}
            {result.data.success && (
              <div className="mt-6 p-4 bg-cyber-green/10 border border-cyber-green/30 rounded-lg">
                <h4 className="text-cyber-green font-tech font-semibold mb-2">
                  ✅ Teste bem-sucedido!
                </h4>
                <p className="text-gray-300 text-sm">
                  O middleware está funcionando corretamente. 
                  {result.data.user?.plan === 'premium' ? (
                    ' Usuário identificado como Premium.'
                  ) : (
                    ' Usuário identificado como Free.'
                  )}
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Instruções */}
        <div className="cyber-card mt-8">
          <h2 className="text-xl font-cyber font-bold text-white mb-6">
            📚 Como funciona
          </h2>
          
          <div className="space-y-4 text-sm font-tech text-gray-300">
            <div>
              <h3 className="text-cyber-blue font-semibold mb-2">
                🔑 API Keys de Teste:
              </h3>
              <ul className="ml-4 space-y-1">
                <li>• <code className="text-cyber-green">zx_test_premium_valid</code> - Simula usuário Premium</li>
                <li>• <code className="text-cyber-blue">zx_test_free_valid</code> - Simula usuário Free</li>
                <li>• <code className="text-red-400">zx_test_invalid_123</code> - Simula chave inválida</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-cyber-blue font-semibold mb-2">
                📡 Métodos de Envio:
              </h3>
              <ul className="ml-4 space-y-1">
                <li>• <strong>Query Parameter:</strong> <code>?token=sua_api_key</code></li>
                <li>• <strong>Header:</strong> <code>x-api-key: sua_api_key</code></li>
                <li>• <strong>Authorization:</strong> <code>Bearer sua_api_key</code></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-cyber-blue font-semibold mb-2">
                🛡️ Sistema Real:
              </h3>
              <p>
                Em produção, o middleware valida as API Keys contra o sistema Zanvexis 
                através do endpoint <code>/api/validate-key/[apiKey]</code>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


