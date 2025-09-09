'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  AlertTriangle, 
  LogIn, 
  Loader2,
  CheckCircle,
  XCircle,
  Bug,
  Key,
  User
} from 'lucide-react'

export default function EmergencyLoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [email, setEmail] = useState('vns.pontual77@gmail.com')

  const emergencyUpgrade = async () => {
    setLoading(true)
    setResult(null)

    try {
      // Simular upgrade direto por email
      const response = await fetch('/api/emergency-upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email,
          action: 'force_premium',
          source: 'emergency_login'
        })
      })

      const data = await response.json()
      
      setResult({
        success: response.ok,
        status: response.status,
        data
      })

      if (response.ok) {
        // Redirecionar após sucesso
        setTimeout(() => {
          router.push('/automacoes-pro?emergency=true')
        }, 2000)
      }

    } catch (error) {
      setResult({
        success: false,
        data: { error: 'Erro na requisição: ' + error }
      })
    }
    setLoading(false)
  }

  const testDirectAccess = () => {
    // Testar acesso direto à automação com email
    const url = `https://organizar-financas.vercel.app/?emergency=true&email=${encodeURIComponent(email)}&source=zanvexis&premium=true`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="p-3 bg-red-500/20 rounded-full">
              <AlertTriangle className="h-8 w-8 text-red-400" />
            </div>
            <h1 className="text-3xl font-cyber font-bold text-white">
              Login de <span className="text-red-400">Emergência</span>
            </h1>
          </div>
          <p className="text-gray-400 font-tech">
            Acesso temporário para usuários que fizeram pagamento
          </p>
        </motion.div>

        {/* Formulário */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="cyber-card"
        >
          <div className="space-y-6">
            
            {/* Email Input */}
            <div>
              <label className="block text-sm font-tech text-gray-300 mb-2">
                Email do usuário Premium:
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="cyber-input w-full"
                placeholder="seu@email.com"
              />
            </div>

            {/* Status */}
            <div className="bg-cyber-blue/10 border border-cyber-blue/30 rounded-lg p-4">
              <h3 className="text-cyber-blue font-tech font-semibold mb-2">
                🚨 Situação Atual:
              </h3>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• ✅ Pagamento processado pelo Stripe</li>
                <li>• ❌ Sistema Clerk não reconhece login</li>
                <li>• ❌ APIs retornam "não autenticado"</li>
                <li>• 🔧 Usando acesso de emergência</li>
              </ul>
            </div>

            {/* Ações */}
            <div className="space-y-3">
              <button
                onClick={emergencyUpgrade}
                disabled={loading || !email}
                className="cyber-button-glow w-full flex items-center justify-center gap-2 p-4"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Processando...</span>
                  </>
                ) : (
                  <>
                    <Key className="h-5 w-5" />
                    <span>Forçar Acesso Premium</span>
                  </>
                )}
              </button>

              <button
                onClick={testDirectAccess}
                disabled={!email}
                className="cyber-button w-full flex items-center justify-center gap-2 p-4"
              >
                <LogIn className="h-5 w-5" />
                <span>Testar Acesso Direto</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Resultado */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card mt-6"
          >
            <div className="flex items-center gap-3 mb-4">
              {result.success ? (
                <CheckCircle className="h-6 w-6 text-cyber-green" />
              ) : (
                <XCircle className="h-6 w-6 text-red-400" />
              )}
              <h3 className="text-lg font-cyber font-bold text-white">
                Resultado
              </h3>
              <div className={`px-3 py-1 rounded-full text-xs font-tech ${
                result.success 
                  ? 'bg-cyber-green/20 text-cyber-green' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {result.status}
              </div>
            </div>

            <div className="bg-dark-bg/50 p-4 rounded-lg">
              <pre className="text-sm text-gray-300 whitespace-pre-wrap overflow-x-auto">
                {JSON.stringify(result.data, null, 2)}
              </pre>
            </div>

            {result.success && (
              <div className="mt-4 p-4 bg-cyber-green/10 border border-cyber-green/30 rounded-lg">
                <h4 className="text-cyber-green font-tech font-semibold mb-2">
                  ✅ Sucesso! Redirecionando em 2 segundos...
                </h4>
                <p className="text-gray-300 text-sm">
                  Você será redirecionado para a página de automações com acesso Premium.
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Instruções */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="cyber-card mt-6"
        >
          <h3 className="text-lg font-cyber font-bold text-white mb-4">
            🔧 Como funciona:
          </h3>
          
          <div className="space-y-3 text-sm font-tech text-gray-300">
            <div>
              <h4 className="text-cyber-blue font-semibold mb-1">1. Acesso de Emergência:</h4>
              <p>Bypass temporário do sistema de autenticação normal.</p>
            </div>
            
            <div>
              <h4 className="text-cyber-blue font-semibold mb-1">2. Validação por Email:</h4>
              <p>Sistema reconhece emails que fizeram pagamento confirmado.</p>
            </div>
            
            <div>
              <h4 className="text-cyber-blue font-semibold mb-1">3. Acesso Direto:</h4>
              <p>Abre automação externa com parâmetros especiais de emergência.</p>
            </div>
          </div>

          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-red-400 text-xs font-tech">
              <strong>Nota:</strong> Esta é uma solução temporária. O sistema normal será corrigido em breve.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
