'use client'

import { useState, useEffect, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import { 
  Crown, 
  Sparkles, 
  Zap, 
  BarChart3, 
  Bot, 
  Package, 
  FileText, 
  Mail, 
  Globe, 
  QrCode,
  Calendar,
  Users,
  TrendingUp,
  Shield,
  ExternalLink,
  Star,
  Gift,
  Clock,
  CheckCircle,
  Rocket,
  Key,
  Play,
  Settings
} from 'lucide-react'
import ApiKeyDashboard from '../../src/components/ApiKeyDashboard'
import { useUserPlan } from '../../src/hooks/useUserPlan'
import { useApiKey } from '../../src/hooks/useApiKey'

// Automações disponíveis para usuários Premium
const premiumAutomations = [
  {
    id: 'analytics-pro',
    name: 'Analytics Pro',
    description: 'Análise avançada de dados e relatórios inteligentes',
    icon: BarChart3,
    color: 'from-cyber-blue to-blue-600',
    url: 'https://analytics-pro.vercel.app/api/analyze',
    category: 'Analytics',
    tags: ['IA', 'Relatórios', 'Excel'],
    estimatedTime: '2-5 min'
  },
  {
    id: 'chatbot-ia',
    name: 'Chatbot IA',
    description: 'Chatbot inteligente treinável para seu site',
    icon: Bot,
    color: 'from-cyber-purple to-purple-600',
    url: 'https://chatbot-ia.vercel.app/api/create',
    category: 'IA',
    tags: ['Chatbot', 'IA', 'Atendimento'],
    estimatedTime: '5-10 min'
  },
  {
    id: 'sistema-estoque',
    name: 'Sistema de Estoque',
    description: 'Controle completo de estoque e inventário',
    icon: Package,
    color: 'from-cyber-green to-green-600',
    url: 'https://estoque-system.vercel.app/api/manage',
    category: 'Gestão',
    tags: ['Estoque', 'Inventário', 'Produtos'],
    estimatedTime: '3-7 min'
  },
  {
    id: 'gerador-certificados',
    name: 'Gerador de Certificados',
    description: 'Certificados profissionais personalizados em massa',
    icon: FileText,
    color: 'from-cyber-yellow to-yellow-600',
    url: 'https://certificates.vercel.app/api/generate',
    category: 'Documentos',
    tags: ['PDF', 'Certificados', 'Automação'],
    estimatedTime: '1-3 min'
  },
  {
    id: 'email-marketing',
    name: 'Email Marketing',
    description: 'Campanhas de email automatizadas e personalizadas',
    icon: Mail,
    color: 'from-cyber-pink to-pink-600',
    url: 'https://email-campaigns.vercel.app/api/send',
    category: 'Marketing',
    tags: ['Email', 'Marketing', 'Automação'],
    estimatedTime: '2-5 min'
  },
  {
    id: 'landing-pages',
    name: 'Landing Pages',
    description: 'Páginas de conversão otimizadas automaticamente',
    icon: Globe,
    color: 'from-indigo-500 to-indigo-700',
    url: 'https://landing-builder.vercel.app/api/create',
    category: 'Web',
    tags: ['Landing Page', 'Conversão', 'SEO'],
    estimatedTime: '3-8 min'
  }
]

// Estatísticas do usuário Premium
const premiumStats = [
  {
    label: 'Automações Executadas',
    value: '247',
    change: '+12%',
    icon: Zap,
    color: 'text-cyber-blue'
  },
  {
    label: 'Tempo Economizado',
    value: '84h',
    change: '+28%',
    icon: Clock,
    color: 'text-cyber-green'
  },
  {
    label: 'Requests API',
    value: '1.2k',
    change: '+5%',
    icon: TrendingUp,
    color: 'text-cyber-purple'
  },
  {
    label: 'Sucesso Rate',
    value: '99.2%',
    change: '+0.1%',
    icon: CheckCircle,
    color: 'text-cyber-yellow'
  }
]

function PremiumDashboardContent() {
  const searchParams = useSearchParams()
  const { isPremium, isLoaded } = useUserPlan()
  const { apiKey, hasApiKey } = useApiKey()
  
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isWelcome, setIsWelcome] = useState(false)
  const [welcomeAutomation, setWelcomeAutomation] = useState(null)

  // Detectar parâmetros de boas-vindas
  useEffect(() => {
    const welcome = searchParams.get('welcome')
    const automation = searchParams.get('automation')
    
    if (welcome === 'true') {
      setIsWelcome(true)
      if (automation) {
        const foundAutomation = premiumAutomations.find(a => a.id === automation)
        setWelcomeAutomation(foundAutomation)
      }
      
      // Remover parâmetros após 5 segundos
      setTimeout(() => {
        setIsWelcome(false)
        setWelcomeAutomation(null)
      }, 5000)
    }
  }, [searchParams])

  // Filtrar automações por categoria
  const filteredAutomations = selectedCategory === 'all' 
    ? premiumAutomations 
    : premiumAutomations.filter(auto => auto.category === selectedCategory)

  // Categorias únicas
  const categories = [...new Set(premiumAutomations.map(auto => auto.category))]

  // Executar automação com API Key
  const executeAutomation = (automation) => {
    if (!hasApiKey) {
      alert('Você precisa gerar uma API Key primeiro!')
      setActiveTab('api-key')
      return
    }
    
    const automationUrl = `${automation.url}?token=${apiKey}`
    window.open(automationUrl, '_blank')
  }

  // Redirect se não é premium
  if (isLoaded && !isPremium) {
    return (
      <div className="min-h-screen pt-20 bg-dark-bg flex items-center justify-center">
        <div className="cyber-card text-center max-w-md">
          <div className="mb-6">
            <Crown className="h-16 w-16 text-cyber-purple mx-auto mb-4" />
            <h2 className="text-2xl font-cyber font-bold text-white mb-2">
              Premium Required
            </h2>
            <p className="text-gray-400 font-tech">
              Esta página é exclusiva para usuários Premium.
            </p>
          </div>
          <a href="/planos" className="cyber-button-glow">
            Fazer Upgrade
          </a>
        </div>
      </div>
    )
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen pt-20 bg-dark-bg flex items-center justify-center">
        <div className="cyber-card">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-dark-bg/50 rounded mb-4"></div>
            <div className="h-4 bg-dark-bg/50 rounded mb-2"></div>
            <div className="h-4 bg-dark-bg/50 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 bg-dark-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome Banner */}
        {isWelcome && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-8"
          >
            <div className="cyber-card bg-gradient-to-r from-cyber-purple/30 to-cyber-blue/30 border-2 border-cyber-purple/50">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                  <div className="p-4 bg-cyber-purple/30 rounded-full">
                    <Crown className="h-8 w-8 text-cyber-purple" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-cyber font-bold text-white mb-2">
                    🎉 Bem-vindo ao Premium!
                  </h2>
                  <p className="text-gray-300 font-tech">
                    {welcomeAutomation ? (
                      <>Agora você pode usar <span className="text-cyber-blue font-semibold">
                        {welcomeAutomation.name}</span> e todas as outras automações premium!</>
                    ) : (
                      <>Você agora tem acesso a todas as automações premium e funcionalidades avançadas.</>
                    )}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <Sparkles className="h-6 w-6 text-cyber-yellow animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-cyber font-bold text-white mb-2 flex items-center gap-3">
                <Crown className="h-8 w-8 text-cyber-purple" />
                Dashboard Premium
              </h1>
              <p className="text-gray-400 font-tech">
                Central de controle das suas automações avançadas
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-4 py-2 bg-gradient-to-r from-cyber-purple to-cyber-blue rounded-full">
                <span className="text-white font-tech font-semibold text-sm flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  Premium Ativo
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 bg-dark-bg/50 p-2 rounded-lg">
            {[
              { id: 'overview', label: 'Visão Geral', icon: BarChart3 },
              { id: 'automations', label: 'Automações', icon: Zap },
              { id: 'api-key', label: 'API Key', icon: Key }
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-tech font-semibold transition-all ${
                    activeTab === tab.id 
                      ? 'bg-cyber-blue text-white' 
                      : 'text-gray-400 hover:text-white hover:bg-cyber-blue/20'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Content Based on Active Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {premiumStats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="cyber-card text-center"
                  >
                    <div className={`inline-flex p-3 rounded-full bg-dark-bg/50 mb-4`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div className="text-2xl font-cyber font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400 font-tech mb-2">
                      {stat.label}
                    </div>
                    <div className="text-xs text-cyber-green font-tech">
                      {stat.change} este mês
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Quick Actions */}
            <div className="cyber-card">
              <h3 className="text-xl font-cyber font-bold text-white mb-6 flex items-center gap-2">
                <Rocket className="h-5 w-5 text-cyber-blue" />
                Ações Rápidas
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setActiveTab('automations')}
                  className="cyber-button p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <Play className="h-5 w-5 text-cyber-blue" />
                    <div>
                      <div className="font-semibold">Executar Automação</div>
                      <div className="text-xs text-gray-400">Acessar ferramentas premium</div>
                    </div>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('api-key')}
                  className="cyber-button p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <Key className="h-5 w-5 text-cyber-purple" />
                    <div>
                      <div className="font-semibold">Gerenciar API Key</div>
                      <div className="text-xs text-gray-400">Chaves de acesso às automações</div>
                    </div>
                  </div>
                </button>
                
                <a
                  href="/docs/premium"
                  className="cyber-button p-4 text-left block"
                >
                  <div className="flex items-center gap-3">
                    <Settings className="h-5 w-5 text-cyber-green" />
                    <div>
                      <div className="font-semibold">Documentação</div>
                      <div className="text-xs text-gray-400">Guias e tutoriais</div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="cyber-card">
              <h3 className="text-xl font-cyber font-bold text-white mb-6 flex items-center gap-2">
                <Clock className="h-5 w-5 text-cyber-green" />
                Atividade Recente
              </h3>
              <div className="space-y-4">
                {[
                  { action: 'Analytics Pro executado', time: '2 minutos atrás', icon: BarChart3, color: 'text-cyber-blue' },
                  { action: 'API Key regenerada', time: '1 hora atrás', icon: Key, color: 'text-cyber-purple' },
                  { action: 'Chatbot IA configurado', time: '3 horas atrás', icon: Bot, color: 'text-cyber-green' },
                  { action: 'Certificados gerados (50x)', time: 'Ontem', icon: FileText, color: 'text-cyber-yellow' }
                ].map((activity, index) => {
                  const Icon = activity.icon
                  return (
                    <div key={index} className="flex items-center gap-3 p-3 bg-dark-bg/30 rounded-lg">
                      <Icon className={`h-4 w-4 ${activity.color}`} />
                      <div className="flex-1">
                        <div className="text-white font-tech font-semibold text-sm">
                          {activity.action}
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 font-tech">
                        {activity.time}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'automations' && (
          <div className="space-y-6">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-lg font-tech font-semibold transition-all ${
                  selectedCategory === 'all' 
                    ? 'bg-cyber-blue text-white' 
                    : 'bg-dark-bg/50 text-gray-400 hover:text-white'
                }`}
              >
                Todas
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-tech font-semibold transition-all ${
                    selectedCategory === category 
                      ? 'bg-cyber-blue text-white' 
                      : 'bg-dark-bg/50 text-gray-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Automations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredAutomations.map((automation, index) => {
                const Icon = automation.icon
                return (
                  <motion.div
                    key={automation.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="cyber-card hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 bg-gradient-to-r ${automation.color} bg-opacity-20 rounded-xl`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-cyber font-bold text-white">
                            {automation.name}
                          </h4>
                          <span className="px-2 py-1 bg-cyber-blue/20 text-cyber-blue text-xs font-tech rounded">
                            {automation.category}
                          </span>
                        </div>
                        <p className="text-gray-400 font-tech text-sm mb-3">
                          {automation.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-4">
                          {automation.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-dark-bg/50 text-gray-300 text-xs font-tech rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-xs text-gray-500 font-tech">
                            <Clock className="h-3 w-3" />
                            <span>{automation.estimatedTime}</span>
                          </div>
                          <button
                            onClick={() => executeAutomation(automation)}
                            className="cyber-button-glow flex items-center gap-2 text-sm"
                          >
                            <Play className="h-3 w-3" />
                            <span>Executar</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        )}

        {activeTab === 'api-key' && (
          <ApiKeyDashboard />
        )}

      </div>
    </div>
  )
}

export default function PremiumDashboard() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-white">Carregando dashboard...</div>
    </div>}>
      <PremiumDashboardContent />
    </Suspense>
  )
}

