'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { 
  X, 
  AlertTriangle, 
  CheckCircle, 
  Loader,
  Calendar,
  CreditCard,
  ArrowLeft
} from 'lucide-react'

export default function CancelarAssinaturaPage() {
  const router = useRouter()
  const { isLoaded, isSignedIn, user } = useUser()
  const [loading, setLoading] = useState(false)
  const [subscriptionData, setSubscriptionData] = useState<any>(null)
  const [canceled, setCanceled] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push('/sign-in')
    }
  }, [isLoaded, isSignedIn, router])

  useEffect(() => {
    if (isSignedIn) {
      fetchSubscriptionStatus()
    }
  }, [isSignedIn])

  const fetchSubscriptionStatus = async () => {
    try {
      const response = await fetch('/api/cancel-subscription')
      const data = await response.json()
      
      if (response.ok) {
        setSubscriptionData(data)
        if (data.cancelAtPeriodEnd) {
          setCanceled(true)
        }
      } else {
        if (data.error === 'Nenhuma assinatura ativa encontrada') {
          setError('Você não possui uma assinatura ativa')
        }
      }
    } catch (error) {
      console.error('Erro ao buscar assinatura:', error)
      setError('Erro ao carregar informações da assinatura')
    }
  }

  const handleCancel = async () => {
    if (!confirm('Tem certeza que deseja cancelar sua assinatura? Você continuará com acesso até o fim do período atual.')) {
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/cancel-subscription', {
        method: 'POST'
      })

      const data = await response.json()

      if (response.ok) {
        setCanceled(true)
        setSubscriptionData({
          ...subscriptionData,
          cancelAtPeriodEnd: true,
          accessUntil: data.accessUntil
        })
      } else {
        setError(data.error || 'Erro ao cancelar assinatura')
      }
    } catch (error) {
      console.error('Erro ao cancelar:', error)
      setError('Erro ao processar cancelamento. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen pt-20 bg-dark-bg flex items-center justify-center">
        <Loader className="h-12 w-12 text-cyber-blue animate-spin" />
      </div>
    )
  }

  if (!isSignedIn) {
    return null
  }

  return (
    <div className="min-h-screen pt-20 bg-dark-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => router.back()}
            className="flex items-center text-gray-400 hover:text-cyber-blue mb-6 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Voltar
          </button>

          <h1 className="text-4xl font-cyber font-bold text-white mb-4">
            Cancelar Assinatura
          </h1>
          <p className="text-gray-400 font-tech">
            Gerencie sua assinatura e cancele quando necessário
          </p>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 mb-6"
          >
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-3" />
              <p className="text-red-400 font-tech">{error}</p>
            </div>
          </motion.div>
        )}

        {subscriptionData && subscriptionData.hasSubscription ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card p-8"
          >
            {canceled || subscriptionData.cancelAtPeriodEnd ? (
              <div className="text-center">
                <X className="h-16 w-16 text-red-500 mx-auto mb-4" />
                <h2 className="text-2xl font-cyber font-bold text-white mb-4">
                  Assinatura Cancelada
                </h2>
                <p className="text-gray-300 font-tech mb-6">
                  Sua assinatura foi cancelada e o acesso premium foi removido imediatamente.
                </p>
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-center mb-2">
                    <AlertTriangle className="h-6 w-6 text-red-400 mr-2" />
                    <span className="text-red-400 font-cyber font-bold text-xl">
                      Acesso Premium Removido
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm font-tech">
                    Você não tem mais acesso às funcionalidades premium. Sua conta foi convertida para o plano gratuito.
                  </p>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => router.push('/planos')}
                    className="w-full cyber-button px-6 py-3"
                  >
                    Reativar Assinatura
                  </button>
                  <button
                    onClick={() => router.push('/dashboard')}
                    className="w-full bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-tech transition-colors"
                  >
                    Voltar ao Dashboard
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-cyber font-bold text-white mb-6">
                    Informações da Assinatura
                  </h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-dark-bg/50 rounded-lg border border-cyber-blue/30">
                      <div className="flex items-center">
                        <CreditCard className="h-5 w-5 text-cyber-blue mr-3" />
                        <span className="text-gray-300 font-tech">Plano:</span>
                      </div>
                      <span className="text-cyber-blue font-cyber font-bold">
                        {subscriptionData.planName || 'Professional'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-dark-bg/50 rounded-lg border border-cyber-blue/30">
                      <div className="flex items-center">
                        <Calendar className="h-5 w-5 text-cyber-blue mr-3" />
                        <span className="text-gray-300 font-tech">Próxima cobrança:</span>
                      </div>
                      <span className="text-white font-tech">
                        {new Date(subscriptionData.currentPeriodEnd).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-dark-bg/50 rounded-lg border border-cyber-blue/30">
                      <span className="text-gray-300 font-tech">Status:</span>
                      <span className="text-cyber-green font-tech font-bold">
                        {subscriptionData.status === 'active' ? 'Ativa' : subscriptionData.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-800 pt-8">
                  <div className="bg-yellow-500/10 border border-yellow-500/50 rounded-lg p-6 mb-6">
                    <div className="flex items-start">
                      <AlertTriangle className="h-6 w-6 text-yellow-500 mr-3 mt-1" />
                      <div>
                        <h3 className="text-yellow-400 font-cyber font-bold mb-2">
                          Antes de Cancelar
                        </h3>
                        <ul className="text-gray-300 font-tech space-y-2 text-sm">
                          <li>• Você continuará com acesso completo até o fim do período atual</li>
                          <li>• Não haverá reembolso pelo período já pago</li>
                          <li>• Você pode reativar sua assinatura a qualquer momento</li>
                          <li>• Após o cancelamento, sua conta será convertida para o plano gratuito</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleCancel}
                    disabled={loading}
                    className="w-full cyber-button-glow bg-red-500/20 hover:bg-red-500/30 border-red-500/50 text-red-400 py-4 px-6 rounded-lg font-tech font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <Loader className="h-5 w-5 mr-2 animate-spin" />
                        Processando...
                      </>
                    ) : (
                      <>
                        <X className="h-5 w-5 mr-2" />
                        Cancelar Assinatura
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card p-8 text-center"
          >
            <AlertTriangle className="h-16 w-16 text-gray-500 mx-auto mb-4" />
            <h2 className="text-2xl font-cyber font-bold text-white mb-4">
              Nenhuma Assinatura Encontrada
            </h2>
            <p className="text-gray-400 font-tech mb-6">
              Você não possui uma assinatura ativa no momento.
            </p>
            <button
              onClick={() => router.push('/planos')}
              className="cyber-button px-6 py-3"
            >
              Ver Planos
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

