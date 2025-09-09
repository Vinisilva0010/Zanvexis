'use client'

import { motion } from 'framer-motion'
import { 
  Key, 
  Code, 
  Shield, 
  Zap, 
  CheckCircle, 
  AlertTriangle,
  ExternalLink,
  Copy,
  BookOpen
} from 'lucide-react'

export default function ApiKeysDocsPage() {
  const handleCopy = (text: string) => {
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
              Documentação <span className="text-cyber-blue">API Keys</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 font-tech">
            Guia completo para usar API Keys nas automações Zanvexis
          </p>
        </motion.div>

        {/* Quick Start */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="cyber-card mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Zap className="h-6 w-6 text-cyber-green" />
            <h2 className="text-2xl font-cyber font-bold text-white">
              Início Rápido
            </h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-cyber-blue rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
              <div>
                <h3 className="font-tech font-semibold text-white">Gere sua API Key</h3>
                <p className="text-gray-400 text-sm">Acesse o <a href="/premium-dashboard" className="text-cyber-blue hover:underline">Dashboard Premium</a> e gere sua chave única.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-cyber-blue rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
              <div>
                <h3 className="font-tech font-semibold text-white">Use nas Automações</h3>
                <p className="text-gray-400 text-sm">Adicione <code className="bg-dark-bg px-2 py-1 rounded text-cyber-blue">?token=sua_api_key</code> na URL da automação.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-cyber-blue rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
              <div>
                <h3 className="font-tech font-semibold text-white">Monitore o Uso</h3>
                <p className="text-gray-400 text-sm">Acompanhe estatísticas e limites no dashboard.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Como Usar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="cyber-card mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Code className="h-6 w-6 text-cyber-purple" />
            <h2 className="text-2xl font-cyber font-bold text-white">
              Como Usar
            </h2>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-tech font-semibold text-cyber-blue mb-3">
                URL Básica da Automação
              </h3>
              <div className="bg-dark-bg/50 p-4 rounded-lg font-mono text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">
                    https://automacao.vercel.app/api/analytics?token=<span className="text-cyber-blue">sua_api_key</span>
                  </span>
                  <button 
                    onClick={() => handleCopy('https://automacao.vercel.app/api/analytics?token=sua_api_key')}
                    className="text-gray-400 hover:text-cyber-blue"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-tech font-semibold text-cyber-blue mb-3">
                Validação de Acesso (para desenvolvedores)
              </h3>
              <div className="bg-dark-bg/50 p-4 rounded-lg font-mono text-sm space-y-2">
                <div className="text-gray-400">// Validar API Key</div>
                <div className="text-gray-300">
                  GET /api/validate-key/<span className="text-cyber-green">[api_key]</span>
                </div>
                <br />
                <div className="text-gray-400">// Resposta JSON</div>
                <div className="text-gray-300">
                  {`{
  "valid": true,
  "isPremium": true,
  "userId": "user_xxx",
  "remainingRequests": 9847
}`}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Segurança */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="cyber-card mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Shield className="h-6 w-6 text-cyber-green" />
            <h2 className="text-2xl font-cyber font-bold text-white">
              Segurança
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-cyber-green mt-0.5" />
              <div>
                <h3 className="font-tech font-semibold text-white">Chaves Únicas</h3>
                <p className="text-gray-400 text-sm">Cada usuário possui uma chave única e intransferível.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-cyber-green mt-0.5" />
              <div>
                <h3 className="font-tech font-semibold text-white">Validação em Tempo Real</h3>
                <p className="text-gray-400 text-sm">Cada request é validado contra nosso sistema de autenticação.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-cyber-green mt-0.5" />
              <div>
                <h3 className="font-tech font-semibold text-white">Revogação Instantânea</h3>
                <p className="text-gray-400 text-sm">Você pode revogar ou regenerar sua chave a qualquer momento.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Limitações */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="cyber-card mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="h-6 w-6 text-cyber-yellow" />
            <h2 className="text-2xl font-cyber font-bold text-white">
              Limitações e Quotas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-dark-bg/30 p-4 rounded-lg">
              <h3 className="font-tech font-semibold text-cyber-blue mb-2">
                Requests Mensais
              </h3>
              <div className="text-2xl font-cyber font-bold text-white mb-1">
                10.000
              </div>
              <p className="text-gray-400 text-xs">
                Renovado automaticamente todo mês
              </p>
            </div>
            
            <div className="bg-dark-bg/30 p-4 rounded-lg">
              <h3 className="font-tech font-semibold text-cyber-blue mb-2">
                Chaves por Usuário
              </h3>
              <div className="text-2xl font-cyber font-bold text-white mb-1">
                1
              </div>
              <p className="text-gray-400 text-xs">
                Regeneração ilimitada
              </p>
            </div>
            
            <div className="bg-dark-bg/30 p-4 rounded-lg">
              <h3 className="font-tech font-semibold text-cyber-blue mb-2">
                Validade
              </h3>
              <div className="text-2xl font-cyber font-bold text-white mb-1">
                ∞
              </div>
              <p className="text-gray-400 text-xs">
                Válida enquanto for Premium
              </p>
            </div>
            
            <div className="bg-dark-bg/30 p-4 rounded-lg">
              <h3 className="font-tech font-semibold text-cyber-blue mb-2">
                Rate Limit
              </h3>
              <div className="text-2xl font-cyber font-bold text-white mb-1">
                100/min
              </div>
              <p className="text-gray-400 text-xs">
                Requests por minuto
              </p>
            </div>
          </div>
        </motion.div>

        {/* Automações Disponíveis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="cyber-card mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="h-6 w-6 text-cyber-purple" />
            <h2 className="text-2xl font-cyber font-bold text-white">
              Automações Disponíveis
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'Analytics Pro', url: 'https://analytics-pro.vercel.app' },
              { name: 'Chatbot IA', url: 'https://chatbot-ia.vercel.app' },
              { name: 'Sistema de Estoque', url: 'https://estoque-system.vercel.app' },
              { name: 'Gerador de Certificados', url: 'https://certificates.vercel.app' },
              { name: 'Email Marketing', url: 'https://email-campaigns.vercel.app' },
              { name: 'Landing Pages', url: 'https://landing-builder.vercel.app' }
            ].map((automation, index) => (
              <div key={index} className="bg-dark-bg/30 p-4 rounded-lg">
                <h3 className="font-tech font-semibold text-white mb-2">
                  {automation.name}
                </h3>
                <div className="flex items-center gap-2">
                  <code className="text-xs text-gray-400 bg-dark-bg px-2 py-1 rounded flex-1">
                    {automation.url}
                  </code>
                  <ExternalLink className="h-3 w-3 text-gray-500" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Suporte */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="cyber-card text-center"
        >
          <h2 className="text-2xl font-cyber font-bold text-white mb-4">
            Precisa de Ajuda?
          </h2>
          <p className="text-gray-400 font-tech mb-6">
            Nossa equipe está pronta para ajudar com qualquer dúvida sobre API Keys.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/premium-dashboard"
              className="cyber-button flex items-center gap-2"
            >
              <Key className="h-4 w-4" />
              <span>Gerenciar API Keys</span>
            </a>
            <a
              href="mailto:suporte@zanvexis.com"
              className="cyber-button-glow flex items-center gap-2"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Contatar Suporte</span>
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

