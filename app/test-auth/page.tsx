'use client'

import { useUser } from '@clerk/nextjs'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  CheckCircle, 
  XCircle, 
  User, 
  Mail,
  Shield,
  Key
} from 'lucide-react'

export default function TestAuthPage() {
  const { isSignedIn, user, isLoaded } = useUser()

  if (!isLoaded) {
    return (
      <div className="min-h-screen pt-20 bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyber-blue mx-auto mb-4"></div>
          <p className="text-gray-400 font-tech">Carregando...</p>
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
          <h1 className="text-4xl font-cyber font-bold text-white mb-6">
            Teste de <span className="text-cyber-blue">Autenticação</span>
          </h1>
          <p className="text-xl text-gray-400 font-tech">
            Verificar se o sistema de login está funcionando corretamente
          </p>
        </motion.div>

        {/* Status da Autenticação */}
        <div className="cyber-card mb-8">
          <div className="flex items-center gap-3 mb-6">
            {isSignedIn ? (
              <CheckCircle className="h-6 w-6 text-cyber-green" />
            ) : (
              <XCircle className="h-6 w-6 text-red-400" />
            )}
            <h2 className="text-xl font-cyber font-bold text-white">
              Status da Autenticação
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-dark-surface/50 p-4 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Estado</div>
              <div className={`font-tech font-semibold ${
                isSignedIn ? 'text-cyber-green' : 'text-red-400'
              }`}>
                {isSignedIn ? '✅ LOGADO' : '❌ NÃO LOGADO'}
              </div>
            </div>
            
            <div className="bg-dark-surface/50 p-4 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Clerk Carregado</div>
              <div className={`font-tech font-semibold ${
                isLoaded ? 'text-cyber-green' : 'text-cyber-yellow'
              }`}>
                {isLoaded ? '✅ SIM' : '⏳ CARREGANDO'}
              </div>
            </div>
          </div>
        </div>

        {/* Informações do Usuário */}
        {isSignedIn && user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <User className="h-6 w-6 text-cyber-blue" />
              <h2 className="text-xl font-cyber font-bold text-white">
                Informações do Usuário
              </h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">User ID</div>
                  <div className="font-tech text-white text-sm break-all">
                    {user.id}
                  </div>
                </div>
                
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Email</div>
                  <div className="font-tech text-white">
                    {user.emailAddresses[0]?.emailAddress || 'N/A'}
                  </div>
                </div>
                
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Nome</div>
                  <div className="font-tech text-white">
                    {user.firstName} {user.lastName}
                  </div>
                </div>
                
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Criado em</div>
                  <div className="font-tech text-white">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </div>
                </div>
              </div>

              {/* Metadados */}
              <div className="bg-dark-surface/50 p-4 rounded-lg">
                <div className="text-sm text-gray-400 mb-2">Public Metadata:</div>
                <pre className="text-xs text-gray-300 whitespace-pre-wrap overflow-x-auto">
                  {JSON.stringify(user.publicMetadata, null, 2)}
                </pre>
              </div>
            </div>
          </motion.div>
        )}

        {/* Ações */}
        <div className="cyber-card mb-8">
          <h2 className="text-xl font-cyber font-bold text-white mb-6">
            🔧 Ações de Teste
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {!isSignedIn ? (
              <>
                <Link href="/sign-up" className="cyber-button-glow flex items-center justify-center gap-2 p-4 text-center">
                  <User className="h-5 w-5" />
                  <span>Criar Conta</span>
                </Link>

                <Link href="/sign-in" className="cyber-button flex items-center justify-center gap-2 p-4 text-center">
                  <Shield className="h-5 w-5" />
                  <span>Fazer Login</span>
                </Link>
              </>
            ) : (
              <>
                <Link href="/dashboard" className="cyber-button-glow flex items-center justify-center gap-2 p-4 text-center">
                  <User className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>

                <Link href="/automacoes-pro" className="cyber-button flex items-center justify-center gap-2 p-4 text-center">
                  <Key className="h-5 w-5" />
                  <span>Automações Premium</span>
                </Link>

                <Link href="/planos" className="cyber-button flex items-center justify-center gap-2 p-4 text-center">
                  <Shield className="h-5 w-5" />
                  <span>Planos</span>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Resultados Esperados */}
        <div className="cyber-card">
          <h2 className="text-xl font-cyber font-bold text-white mb-6">
            📋 Resultados Esperados
          </h2>
          
          <div className="space-y-4 text-sm font-tech text-gray-300">
            <div>
              <h3 className="text-cyber-blue font-semibold mb-2">✅ Se tudo estiver funcionando:</h3>
              <ul className="ml-4 space-y-1">
                <li>• Página carrega sem erros</li>
                <li>• Status de autenticação é mostrado corretamente</li>
                <li>• Botões de ação aparecem baseados no status de login</li>
                <li>• Informações do usuário são exibidas quando logado</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-cyber-blue font-semibold mb-2">🔧 Para testar o fluxo completo:</h3>
              <ol className="ml-4 space-y-1 list-decimal">
                <li>Se não estiver logado, clique em "Criar Conta"</li>
                <li>Complete o processo de cadastro</li>
                <li>Volte para esta página e verifique se está logado</li>
                <li>Teste acesso às automações premium</li>
                <li>Teste o fluxo de pagamento</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
