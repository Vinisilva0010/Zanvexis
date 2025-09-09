'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useUser } from '@clerk/nextjs'
import { 
  Bug, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  Loader2,
  AlertTriangle,
  Zap,
  User,
  Key
} from 'lucide-react'

export default function DebugPremiumPage() {
  const { user, isSignedIn } = useUser()
  const [loading, setLoading] = useState(false)
  const [upgradeLoading, setUpgradeLoading] = useState(false)
  const [status, setStatus] = useState<any>(null)
  const [upgradeResult, setUpgradeResult] = useState<any>(null)

  const checkStatus = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/user/upgrade-to-premium')
      const data = await response.json()
      setStatus(data)
    } catch (error) {
      console.error('Erro ao verificar status:', error)
    }
    setLoading(false)
  }

  const forceUpgrade = async () => {
    setUpgradeLoading(true)
    setUpgradeResult(null)
    
    try {
      const response = await fetch('/api/user/upgrade-to-premium', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
      
      const data = await response.json()
      setUpgradeResult({
        success: response.ok,
        status: response.status,
        data
      })

      // Atualizar status após upgrade
      if (response.ok) {
        setTimeout(() => {
          checkStatus()
          // Forçar atualização do Clerk
          window.location.reload()
        }, 2000)
      }
      
    } catch (error) {
      setUpgradeResult({
        success: false,
        data: { error: 'Erro na requisição: ' + error }
      })
    }
    setUpgradeLoading(false)
  }

  const testAutomation = async () => {
    try {
      const response = await fetch('/api/user/api-key')
      const data = await response.json()
      
      if (data.hasApiKey || data.isPremium) {
        const url = `https://organizar-financas.vercel.app/?token=${data.apiKey || 'test'}&source=zanvexis&premium=true`
        window.open(url, '_blank')
      } else {
        alert('Usuário não é Premium ou não tem API Key')
      }
    } catch (error) {
      alert('Erro ao testar automação: ' + error)
    }
  }

  useEffect(() => {
    if (isSignedIn) {
      checkStatus()
    }
  }, [isSignedIn])

  if (!isSignedIn) {
    return (
      <div className="min-h-screen pt-20 bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-cyber font-bold text-white mb-4">
            Faça login para continuar
          </h1>
          <p className="text-gray-400">Esta página é para debug de usuários Premium</p>
        </div>
      </div>
    )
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
            <div className="p-3 bg-red-500/20 rounded-full">
              <Bug className="h-8 w-8 text-red-400" />
            </div>
            <h1 className="text-4xl font-cyber font-bold text-white">
              Debug <span className="text-red-400">Premium</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 font-tech">
            Ferramenta para corrigir problemas de reconhecimento Premium
          </p>
        </motion.div>

        {/* Status do Usuário */}
        <div className="cyber-card mb-8">
          <div className="flex items-center gap-3 mb-6">
            <User className="h-6 w-6 text-cyber-blue" />
            <h2 className="text-xl font-cyber font-bold text-white">Informações do Usuário</h2>
            <button
              onClick={checkStatus}
              disabled={loading}
              className="ml-auto p-2 text-gray-400 hover:text-cyber-blue"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          
          {status && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Email</div>
                  <div className="font-tech font-semibold text-white">
                    {status.user?.email}
                  </div>
                </div>
                
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Plano Atual</div>
                  <div className={`font-tech font-semibold ${
                    status.currentPlan === 'premium' ? 'text-cyber-green' : 'text-red-400'
                  }`}>
                    {status.currentPlan?.toUpperCase()}
                  </div>
                </div>
                
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Pode Fazer Upgrade</div>
                  <div className={`font-tech font-semibold ${
                    status.canUpgrade ? 'text-cyber-green' : 'text-red-400'
                  }`}>
                    {status.canUpgrade ? '✅ SIM' : '❌ NÃO'}
                  </div>
                </div>
                
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">User ID</div>
                  <div className="font-tech font-semibold text-white text-xs">
                    {status.user?.id}
                  </div>
                </div>
              </div>

              {/* Metadados */}
              <div className="space-y-3">
                <h3 className="text-lg font-cyber font-bold text-white">Metadados</h3>
                
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-2">Public Metadata:</div>
                  <pre className="text-xs text-gray-300 whitespace-pre-wrap">
                    {JSON.stringify(status.user?.publicMetadata, null, 2)}
                  </pre>
                </div>
                
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-2">Private Metadata:</div>
                  <pre className="text-xs text-gray-300 whitespace-pre-wrap">
                    {JSON.stringify(status.user?.privateMetadata, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Ações de Correção */}
        <div className="cyber-card mb-8">
          <h2 className="text-xl font-cyber font-bold text-white mb-6">
            🔧 Ações de Correção
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={forceUpgrade}
              disabled={upgradeLoading || !status?.canUpgrade}
              className="cyber-button-glow flex items-center justify-center gap-2 p-4"
            >
              {upgradeLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Upgrading...</span>
                </>
              ) : (
                <>
                  <Zap className="h-5 w-5" />
                  <span>Forçar Upgrade Premium</span>
                </>
              )}
            </button>

            <button
              onClick={testAutomation}
              disabled={status?.currentPlan !== 'premium'}
              className="cyber-button flex items-center justify-center gap-2 p-4"
            >
              <Key className="h-5 w-5" />
              <span>Testar Automação</span>
            </button>

            <button
              onClick={() => window.location.reload()}
              className="cyber-button flex items-center justify-center gap-2 p-4"
            >
              <RefreshCw className="h-5 w-5" />
              <span>Recarregar Página</span>
            </button>
          </div>
        </div>

        {/* Resultado do Upgrade */}
        {upgradeResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card"
          >
            <div className="flex items-center gap-3 mb-6">
              {upgradeResult.success ? (
                <CheckCircle className="h-6 w-6 text-cyber-green" />
              ) : (
                <XCircle className="h-6 w-6 text-red-400" />
              )}
              <h2 className="text-xl font-cyber font-bold text-white">
                Resultado do Upgrade
              </h2>
              <div className={`px-3 py-1 rounded-full text-xs font-tech ${
                upgradeResult.success 
                  ? 'bg-cyber-green/20 text-cyber-green' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {upgradeResult.status}
              </div>
            </div>

            <div className="bg-dark-bg/50 p-4 rounded-lg">
              <pre className="text-sm text-gray-300 whitespace-pre-wrap overflow-x-auto">
                {JSON.stringify(upgradeResult.data, null, 2)}
              </pre>
            </div>

            {upgradeResult.success && (
              <div className="mt-4 p-4 bg-cyber-green/10 border border-cyber-green/30 rounded-lg">
                <h4 className="text-cyber-green font-tech font-semibold mb-2">
                  ✅ Upgrade realizado com sucesso!
                </h4>
                <p className="text-gray-300 text-sm mb-3">
                  Próximos passos:
                </p>
                <ul className="text-gray-300 text-sm space-y-1">
                  {upgradeResult.data.nextSteps?.map((step: string, index: number) => (
                    <li key={index}>• {step}</li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        )}

        {/* Instruções */}
        <div className="cyber-card mt-8">
          <h2 className="text-xl font-cyber font-bold text-white mb-6">
            📚 Como usar esta ferramenta
          </h2>
          
          <div className="space-y-4 text-sm font-tech text-gray-300">
            <div>
              <h3 className="text-cyber-blue font-semibold mb-2">🎯 Propósito:</h3>
              <p>Esta página corrige problemas quando você fez o pagamento mas o sistema não reconhece como Premium.</p>
            </div>
            
            <div>
              <h3 className="text-cyber-blue font-semibold mb-2">🔧 Como funciona:</h3>
              <ol className="ml-4 space-y-1 list-decimal">
                <li>Verifica seu status atual no sistema</li>
                <li>Se você é um email autorizado, permite forçar upgrade</li>
                <li>Atualiza seus metadados no Clerk para Premium</li>
                <li>Testa se o acesso às automações está funcionando</li>
              </ol>
            </div>

            <div>
              <h3 className="text-cyber-blue font-semibold mb-2">⚠️ Importante:</h3>
              <ul className="ml-4 space-y-1">
                <li>• Esta é uma ferramenta temporária para corrigir problemas específicos</li>
                <li>• Apenas emails autorizados podem usar o upgrade forçado</li>
                <li>• Após o upgrade, pode ser necessário fazer logout/login</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
