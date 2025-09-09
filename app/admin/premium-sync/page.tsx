'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Settings, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  Loader2,
  AlertTriangle,
  Users,
  Search,
  Zap
} from 'lucide-react'

export default function PremiumSyncAdminPage() {
  const [loading, setLoading] = useState(false)
  const [syncLoading, setSyncLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [result, setResult] = useState<any>(null)
  const [problemUsers, setProblemUsers] = useState<any[]>([])

  const checkUser = async () => {
    if (!email) return
    
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/admin/sync-premium', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: email.trim(),
          action: 'check'
        })
      })

      const data = await response.json()
      setResult({
        success: response.ok,
        status: response.status,
        data
      })

    } catch (error) {
      setResult({
        success: false,
        data: { error: 'Erro na requisição: ' + error }
      })
    }
    setLoading(false)
  }

  const syncUser = async (userEmail: string) => {
    setSyncLoading(true)

    try {
      const response = await fetch('/api/admin/sync-premium', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: userEmail,
          action: 'sync'
        })
      })

      const data = await response.json()
      
      if (response.ok) {
        alert(`✅ Usuário ${userEmail} sincronizado com sucesso!`)
        // Atualizar resultado se estiver visualizando o mesmo usuário
        if (userEmail === email) {
          checkUser()
        }
      } else {
        alert(`❌ Erro: ${data.error}`)
      }

    } catch (error) {
      alert('❌ Erro na sincronização: ' + error)
    }
    setSyncLoading(false)
  }

  const scanProblemUsers = async () => {
    setLoading(true)
    setProblemUsers([])

    try {
      const response = await fetch('/api/admin/sync-premium?key=admin_sync_2024')
      const data = await response.json()
      
      if (response.ok) {
        setProblemUsers(data.users || [])
      } else {
        alert('❌ Erro ao buscar usuários com problemas')
      }

    } catch (error) {
      alert('❌ Erro na busca: ' + error)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen pt-20 bg-dark-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-6xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="p-3 bg-cyber-blue/20 rounded-full">
              <Settings className="h-8 w-8 text-cyber-blue" />
            </div>
            <h1 className="text-4xl font-cyber font-bold text-white">
              Admin <span className="text-cyber-blue">Premium Sync</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 font-tech">
            Ferramenta para sincronizar status premium dos usuários
          </p>
        </motion.div>

        {/* Verificação Individual */}
        <div className="cyber-card mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Search className="h-6 w-6 text-cyber-blue" />
            <h2 className="text-xl font-cyber font-bold text-white">Verificar Usuário Individual</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-tech text-gray-300 mb-2">
                Email do usuário:
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="cyber-input w-full"
                placeholder="usuario@email.com"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={checkUser}
                disabled={loading || !email}
                className="cyber-button flex items-center gap-2 px-6 py-3"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Verificando...</span>
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4" />
                    <span>Verificar</span>
                  </>
                )}
              </button>

              <button
                onClick={() => syncUser(email)}
                disabled={syncLoading || !email}
                className="cyber-button-glow flex items-center gap-2 px-6 py-3"
              >
                {syncLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sincronizando...</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Forçar Sync</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Resultado da Verificação */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              {result.success ? (
                <CheckCircle className="h-6 w-6 text-cyber-green" />
              ) : (
                <XCircle className="h-6 w-6 text-red-400" />
              )}
              <h2 className="text-xl font-cyber font-bold text-white">
                Resultado da Verificação
              </h2>
            </div>

            <div className="space-y-4">
              {/* Status do Usuário */}
              {result.data.user && (
                <div>
                  <h3 className="text-lg font-tech font-semibold text-cyber-blue mb-3">
                    👤 Usuário no Clerk:
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-dark-surface/50 p-3 rounded-lg">
                      <div className="text-sm text-gray-400 mb-1">Email</div>
                      <div className="font-tech text-white">{result.data.user.email}</div>
                    </div>
                    <div className="bg-dark-surface/50 p-3 rounded-lg">
                      <div className="text-sm text-gray-400 mb-1">Plano Atual</div>
                      <div className={`font-tech font-semibold ${
                        result.data.user.currentPlan === 'premium' ? 'text-cyber-green' : 'text-red-400'
                      }`}>
                        {result.data.user.currentPlan?.toUpperCase() || 'FREE'}
                      </div>
                    </div>
                    <div className="bg-dark-surface/50 p-3 rounded-lg">
                      <div className="text-sm text-gray-400 mb-1">Recomendação</div>
                      <div className={`font-tech font-semibold ${
                        result.data.recommendation === 'sync_required' ? 'text-cyber-yellow' : 'text-cyber-green'
                      }`}>
                        {result.data.recommendation === 'sync_required' ? 'SYNC NECESSÁRIO' : 'OK'}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Status no Stripe */}
              {result.data.stripe && (
                <div>
                  <h3 className="text-lg font-tech font-semibold text-cyber-blue mb-3">
                    💳 Dados no Stripe:
                  </h3>
                  <div className="bg-dark-surface/50 p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-gray-400 mb-1">Customer ID</div>
                        <div className="font-tech text-white">{result.data.stripe.customerId}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400 mb-1">Assinaturas Ativas</div>
                        <div className="font-tech text-cyber-green">{result.data.stripe.subscriptions.length}</div>
                      </div>
                    </div>
                    
                    {result.data.stripe.subscriptions.map((sub: any, index: number) => (
                      <div key={index} className="border-t border-gray-600 pt-3 mt-3">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                          <div>
                            <span className="text-gray-400">Status:</span>
                            <span className="ml-2 text-cyber-green">{sub.status}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">Plano:</span>
                            <span className="ml-2 text-white">{sub.planName}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">Expira:</span>
                            <span className="ml-2 text-white">{new Date(sub.currentPeriodEnd).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dados Brutos */}
              <details className="bg-dark-bg/50 rounded-lg">
                <summary className="p-4 cursor-pointer text-gray-400 font-tech">
                  📋 Ver dados completos (JSON)
                </summary>
                <div className="p-4 border-t border-gray-600">
                  <pre className="text-xs text-gray-300 whitespace-pre-wrap overflow-x-auto">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </div>
              </details>
            </div>
          </motion.div>
        )}

        {/* Scan de Problemas */}
        <div className="cyber-card mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Users className="h-6 w-6 text-cyber-blue" />
            <h2 className="text-xl font-cyber font-bold text-white">Usuários com Problemas</h2>
          </div>
          
          <div className="space-y-4">
            <button
              onClick={scanProblemUsers}
              disabled={loading}
              className="cyber-button flex items-center gap-2 px-6 py-3"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Escaneando...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4" />
                  <span>Escanear Usuários com Problemas</span>
                </>
              )}
            </button>

            {problemUsers.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-tech font-semibold text-cyber-yellow">
                  ⚠️ {problemUsers.length} usuário(s) com problemas encontrado(s):
                </h3>
                
                {problemUsers.map((user, index) => (
                  <div key={index} className="bg-dark-surface/50 p-4 rounded-lg border border-cyber-yellow/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-tech font-semibold text-white">{user.email}</div>
                        <div className="text-sm text-gray-400">
                          Tem assinatura ativa no Stripe mas não está marcado como Premium
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Customer ID: {user.stripeCustomerId}
                        </div>
                      </div>
                      <button
                        onClick={() => syncUser(user.email)}
                        disabled={syncLoading}
                        className="cyber-button-glow px-4 py-2 text-sm"
                      >
                        Corrigir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Instruções */}
        <div className="cyber-card">
          <h2 className="text-xl font-cyber font-bold text-white mb-6">
            📚 Como usar
          </h2>
          
          <div className="space-y-4 text-sm font-tech text-gray-300">
            <div>
              <h3 className="text-cyber-blue font-semibold mb-2">🔍 Verificação Individual:</h3>
              <ul className="ml-4 space-y-1">
                <li>• Digite o email do usuário para verificar status</li>
                <li>• Compare dados entre Clerk e Stripe</li>
                <li>• Use "Forçar Sync" se houver inconsistências</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-cyber-blue font-semibold mb-2">👥 Scan de Problemas:</h3>
              <ul className="ml-4 space-y-1">
                <li>• Encontra usuários que pagaram mas não estão como Premium</li>
                <li>• Permite correção em massa</li>
                <li>• Útil para resolver problemas de webhook</li>
              </ul>
            </div>

            <div className="mt-6 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-red-400 text-xs font-tech">
                <strong>⚠️ ATENÇÃO:</strong> Esta é uma ferramenta administrativa. Use apenas se necessário e com cuidado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
