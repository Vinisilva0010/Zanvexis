'use client'
import { SetupManager } from '@/src/utils/setupManager'
import { Plus } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Play, Eye, Star, Search, Zap, Users, Clock, CheckCircle } from 'lucide-react'
import { useUser } from '@clerk/nextjs'
import type { Automation } from '@/app/automacoes-pro/data'
import { automations as automationsData, slugify } from '@/app/automacoes-pro/data'

export default function AutomacoesPage() {
  const [selectedCategory, setSelectedCategory] = useState('todas')
  const [searchTerm, setSearchTerm] = useState('')
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [setupCards, setSetupCards] = useState<number[]>([])
  const [selectedAutomation, setSelectedAutomation] = useState<Automation | null>(null)
  const { isSignedIn } = useUser()

  const automations: Automation[] = automationsData

  // Adicione este useEffect para carregar cards do setup:
 useEffect(() => {
  const cards = SetupManager.getSetupCards()
  const cardIds = cards.map(card => card.id)
  setSetupCards(cardIds)
}, [])

  const categories = (() => {
    const map = new Map<string, { id: string; label: string; count: number }>()
    automations.forEach(a => {
      const existing = map.get(a.categoryId)
      if (existing) {
        existing.count += 1
      } else {
        map.set(a.categoryId, { id: a.categoryId, label: a.category, count: 1 })
      }
    })
    return [
      { id: 'todas', label: 'Todas', count: automations.length },
      ...Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label))
    ]
  })()

  const normalizedSearch = searchTerm.trim().toLowerCase()
  const filteredAutomations = automations.filter(automation => {
    const matchesCategory = selectedCategory === 'todas' || automation.categoryId === selectedCategory
    if (!normalizedSearch) return matchesCategory
    const matchesSearch =
      automation.name.toLowerCase().includes(normalizedSearch) ||
      automation.description.toLowerCase().includes(normalizedSearch) ||
      automation.tags.some(tag => tag.toLowerCase().includes(normalizedSearch)) ||
      automation.category.toLowerCase().includes(normalizedSearch)
    return matchesCategory && matchesSearch
  })

 
  const router = useRouter();

// SUBSTITUA APENAS a função handleExecuteAutomation no seu page.tsx:

// SUBSTITUA a função handleExecuteAutomation no seu page.tsx por esta:

const handleExecuteAutomation = async (automation: Automation) => {
  console.log('🎯 Executando automação:', automation.name, 'Usuário logado:', isSignedIn)
  
  const requiresAuth = automation.price === 'Premium' || automation.price === 'Enterprise'
  
  if (requiresAuth && !isSignedIn) {
    alert('Faça login para executar automações premium!')
    router.push('/sign-in')
    return
  }

  // Se é automação Premium
  if (automation.price === 'Premium') {
    try {
      // Se é automação externa Premium
      if (automation.isPremiumExternal) {
        console.log('🔑 Acessando automação externa Premium:', automation.name)
        
        // Buscar API Key usando a API cookie (com verificação rigorosa)
        const apiKeyResponse = await fetch('/api/user/api-key-cookie', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          }
        })
        
        console.log('📡 Resposta da API Key:', apiKeyResponse.status)
        
        if (!apiKeyResponse.ok) {
          const errorData = await apiKeyResponse.json()
          console.log('❌ Erro na API Key:', errorData)
          
          if (apiKeyResponse.status === 401) {
            alert('Faça login para acessar automações Premium!')
            router.push('/sign-in')
            return
          }
          
          if (apiKeyResponse.status === 403) {
            if (confirm('Esta automação é exclusiva para usuários Premium. Deseja fazer upgrade agora?')) {
              router.push('/planos?upgrade=premium&source=automacao&automation=' + automation.id)
            }
            return
          }
          
          // Para outros erros, mostrar detalhes
          alert(`Erro ao verificar acesso Premium: ${errorData.error || 'Erro desconhecido'}`)
          return
        }
        
        const apiKeyData = await apiKeyResponse.json()
        console.log('✅ Dados da API Key recebidos:', { hasApiKey: apiKeyData.hasApiKey, isPremium: apiKeyData.isPremium })
        
        // Se não tem API Key ainda (usuário Premium mas sem key gerada)
        if (!apiKeyData.hasApiKey || !apiKeyData.apiKey) {
          if (confirm('Você precisa gerar uma API Key Premium para usar esta automação. Deseja gerar agora?')) {
            console.log('🔄 Gerando nova API Key...')
            
            // Gerar API Key automaticamente
            const generateResponse = await fetch('/api/user/api-key-cookie', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              }
            })
            
            if (generateResponse.ok) {
              const newKeyData = await generateResponse.json()
              console.log('✅ Nova API Key gerada:', newKeyData.success)
              
              if (newKeyData.success && newKeyData.apiKey) {
                // Usar a nova API Key
                const url = `${automation.automationUrl}?token=${newKeyData.apiKey}&source=zanvexis&premium=true&user=premium`
                console.log('🚀 Abrindo automação com nova API Key')
                window.open(url, '_blank', 'noopener,noreferrer')
                return
              } else {
                alert('Erro ao gerar API Key. Tente novamente.')
                return
              }
            } else {
              const generateError = await generateResponse.json()
              console.log('❌ Erro ao gerar API Key:', generateError)
              alert(`Erro ao gerar API Key: ${generateError.error || 'Erro desconhecido'}`)
              return
            }
          }
          return
        }
        
        // Tem API Key - abrir automação
        const url = `${automation.automationUrl}?token=${apiKeyData.apiKey}&source=zanvexis&premium=true&user=${apiKeyData.keyInfo?.created || 'premium'}`
        console.log('✅ Abrindo automação externa com API Key existente')
        window.open(url, '_blank', 'noopener,noreferrer')
        return
      }
    } catch (error) {
      console.error('❌ Erro detalhado ao acessar automação Premium:', error)
      alert(`Erro técnico: ${error instanceof Error ? error.message : 'Erro desconhecido'}. Verifique o console para mais detalhes.`)
      return
    }
  }

  // Lógica original para automações normais/internas
  const url = automation.automationUrl
  if (url) {
    const isExternal = /^https?:\/\//i.test(url)
    if (isExternal) {
      window.open(url, '_blank', 'noopener,noreferrer')
    } else {
      router.push(url)
    }
  } else {
    alert('Link da automação não configurado. Entre em contato com o suporte.')
  }
}

// Adicione esta função para adicionar ao setup:
const handleAddToSetup = (automation: Automation) => {
  // Criar uma versão serializable da automação (sem o componente icon)
  const automationToSave = {
    ...automation,
    icon: null // Remove o icon component para poder salvar no localStorage
  }
  
  const success = SetupManager.addCardToSetup(automationToSave)
  
  if (success) {
    setSetupCards(prev => [...prev, automation.id])
    alert(`${automation.name} adicionado ao seu setup!`)
    
    setTimeout(() => {
      router.push('/setup')
    }, 1000)
  } else {
    alert('Esta automação já está no seu setup!')
  }
}

  const getPriceColor = (price: string) => {
    switch (price) {
      case 'Grátis': return 'text-cyber-green'
      case 'Premium': return 'text-cyber-blue'
      case 'Enterprise': return 'text-cyber-purple'
      default: return 'text-gray-400'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Fácil': return 'text-cyber-green'
      case 'Médio': return 'text-cyber-yellow'
      case 'Avançado': return 'text-cyber-pink'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="min-h-screen pt-20 bg-dark-bg">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
    {/* Header */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-12"
    >
      <h1 className="text-4xl lg:text-5xl font-cyber font-bold text-white mb-6">
        Automações <span className="text-cyber-blue">Premium</span>
      </h1>
      <p className="text-xl text-gray-400 font-tech max-w-4xl mx-auto leading-relaxed mb-8">
        Acesse nossa suíte completa de automações avançadas. Ferramentas profissionais com IA, 
        integrações exclusivas e recursos premium para empresas que buscam máxima eficiência.
      </p>
      
      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
        <div className="bg-dark-surface/50 border border-cyber-blue/30 rounded-lg p-6 text-center">
          <div className="text-3xl mb-3">🚀</div>
          <h3 className="text-lg font-tech font-bold text-cyber-blue mb-2">
            Tecnologia Avançada
          </h3>
          <p className="text-gray-400 text-sm">
            Automações com IA, machine learning e integrações com APIs exclusivas para resultados superiores.
          </p>
        </div>
        
        <div className="bg-dark-surface/50 border border-cyber-purple/30 rounded-lg p-6 text-center">
          <div className="text-3xl mb-3">🎯</div>
          <h3 className="text-lg font-tech font-bold text-cyber-purple mb-2">
            Resultados Profissionais
          </h3>
          <p className="text-gray-400 text-sm">
            Automações testadas por milhares de empresas, com ROI comprovado e suporte técnico dedicado.
          </p>
        </div>
        
        <div className="bg-dark-surface/50 border border-cyber-yellow/30 rounded-lg p-6 text-center">
          <div className="text-3xl mb-3">💎</div>
          <h3 className="text-lg font-tech font-bold text-cyber-yellow mb-2">
            Acesso Ilimitado
          </h3>
          <p className="text-gray-400 text-sm">
            Use quantas vezes quiser, sem limites de execução. Plano único de R$ 50/mês para tudo.
          </p>
        </div>
      </div>
      
      {/* Premium Features */}
      <div className="bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 border border-cyber-blue/30 rounded-lg p-6 max-w-4xl mx-auto mb-8">
        <h3 className="text-xl font-tech font-bold text-cyber-blue mb-4">
          Recursos Exclusivos Premium
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          <div className="flex items-center space-x-3">
            <div className="text-cyber-green">✓</div>
            <span className="text-gray-300 font-tech">APIs e integrações externas</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-cyber-green">✓</div>
            <span className="text-gray-300 font-tech">Processamento com IA avançada</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-cyber-green">✓</div>
            <span className="text-gray-300 font-tech">Relatórios e analytics detalhados</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-cyber-green">✓</div>
            <span className="text-gray-300 font-tech">Funcionalidades offline (PWA)</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-cyber-green">✓</div>
            <span className="text-gray-300 font-tech">Backup automático na nuvem</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-cyber-green">✓</div>
            <span className="text-gray-300 font-tech">Suporte prioritário 24/7</span>
          </div>
        </div>
      </div>

      {/* Video Section */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-dark-surface/30 border border-cyber-purple/30 rounded-lg p-8">
          <h3 className="text-2xl font-tech font-bold text-cyber-purple mb-4 text-center">
            Veja o Poder das Automações Premium
          </h3>
          <p className="text-gray-400 text-center mb-6 font-tech">
            Demonstração das funcionalidades exclusivas e como elas podem transformar seu negócio
          </p>
          
          {/* Video Container */}
          <div className="aspect-video bg-gradient-to-br from-cyber-purple/20 to-cyber-blue/20 rounded-lg overflow-hidden relative">
            <video
              className="w-full h-full object-cover"
              controls
              poster="/image/video-thumbnail-premium.jpg" // Adicione uma imagem de capa se tiver
              src="/videos/automacoes-premium-demo.mp4" // Substitua pelo caminho do seu vídeo
            >
              Seu navegador não suporta o elemento de vídeo.
            </video>
            
            {/* Fallback caso não tenha vídeo ainda */}
            <div className="absolute inset-0 flex items-center justify-center bg-dark-surface/50">
              <div className="text-center">
                <div className="text-6xl mb-4">🎬</div>
                <p className="text-gray-400 font-tech">
                  Demo das automações premium em breve
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Status Banner */}
      <div className="bg-cyber-blue/10 border border-cyber-blue/30 rounded-lg p-4 max-w-2xl mx-auto">
        <div className="flex items-center justify-center space-x-3">
          <div className="w-3 h-3 bg-cyber-blue rounded-full animate-pulse"></div>
          <span className="text-cyber-blue font-tech font-medium">
            12 automações premium ativas e funcionando
          </span>
          <div className="text-cyber-blue">⭐</div>
        </div>
      </div>
    </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-6"
        >
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar automações, tags ou categorias..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="cyber-input w-full pl-12 pr-4 py-4 text-lg"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-tech font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-cyber-blue text-dark-bg border-2 border-cyber-blue'
                    : 'bg-dark-surface/50 text-gray-300 border-2 border-cyber-blue/30 hover:border-cyber-blue/60'
                }`}
              >
                {category.label}
                <span className="ml-2 text-sm opacity-75">
                  ({category.count})
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Automations Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredAutomations.map((automation, index) => {
              const Icon = automation.icon
              return (
                <motion.div
                  key={automation.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className="cyber-card group hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-cyber-blue/20"
                >
                  {/* Thumbnail */}
                  <div className="relative mb-6 overflow-hidden rounded-lg">
                    <Image
                      src={automation.thumbnail}
                      alt={automation.name}
                      width={400}
                      height={192}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                    
                    {/* Price Badge */}
                    <div className={`absolute top-4 right-4 px-3 py-1 bg-dark-bg/80 backdrop-blur-sm rounded-full text-sm font-tech font-semibold ${getPriceColor(automation.price)}`}>
                      {automation.price}
                    </div>

                    {/* Play Button Overlay */}
                    <button
                      onClick={() => {
                        setSelectedAutomation(automation)
                        setShowVideoModal(true)
                      }}
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-dark-bg/50"
                    >
                      <div className="p-4 bg-cyber-blue/20 backdrop-blur-sm rounded-full hover:bg-cyber-blue/40 transition-colors">
                        <Play className="h-8 w-8 text-cyber-blue" />
                      </div>
                    </button>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-cyber-blue/20 rounded-lg">
                          <Icon className="h-6 w-6 text-cyber-blue" />
                        </div>
                        <div>
                          <h3 className="text-xl font-tech font-bold text-white group-hover:text-cyber-blue transition-colors">
                            {automation.name}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {automation.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {automation.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 rounded-full text-xs font-tech text-cyber-blue"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-cyber-yellow fill-current" />
                        <span>{automation.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{automation.users}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{automation.duration}</span>
                      </div>
                      <div className={`font-medium ${getDifficultyColor(automation.difficulty)}`}>
                        {automation.difficulty}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2 pt-4 border-t border-cyber-blue/20">
                      <button
                        onClick={() => {
                          setSelectedAutomation(automation)
                          setShowVideoModal(true)
                        }}
                        className="flex-1 flex items-center justify-center space-x-2 py-3 bg-dark-surface/50 border border-cyber-blue/30 rounded-lg text-cyber-blue hover:bg-cyber-blue/10 hover:border-cyber-blue/60 transition-all duration-300"
                      >
                        <Eye className="h-4 w-4" />
                        <span className="font-tech font-medium">Ver Vídeo</span>
                      </button>
                      
                      {/* Botão Setup */}
                      {!setupCards.includes(automation.id) ? (
                        <button
                          onClick={() => handleAddToSetup(automation)}
                          className="px-3 py-3 bg-cyber-green/20 border border-cyber-green/30 rounded-lg text-cyber-green hover:bg-cyber-green/10 hover:border-cyber-green/60 transition-all duration-300"
                          title="Adicionar ao Setup"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => router.push('/setup')}
                          className="px-3 py-3 bg-gray-600/20 border border-gray-600/30 rounded-lg text-gray-400 hover:bg-gray-600/10 hover:border-gray-600/60 transition-all duration-300"
                          title="No Setup - Ver Setup"
                        >
                          ✓
                        </button>
                      )}
                      
                      <button
                        onClick={() => handleExecuteAutomation(automation)}
                        className="cyber-button px-6 py-3 flex items-center space-x-2"
                      >
                        <Zap className="h-4 w-4" />
                        <span>Executar</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            }
            )}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredAutomations.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="space-y-4">
              <div className="text-6xl">🤖</div>
              <h3 className="text-2xl font-tech font-bold text-white">
                Nenhuma automação encontrada
              </h3>
              <p className="text-gray-400 max-w-md mx-auto">
                Tente ajustar seus filtros ou termo de busca para encontrar automações.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('todas')
                }}
                className="cyber-button px-6 py-3 mt-6"
              >
                Limpar Filtros
              </button>
            </div>
          </motion.div>
        )}

        {/* TODO: Área comentada para adicionar automações reais */}
        {/*
          ÁREA PARA ADICIONAR AUTOMAÇÕES REAIS:
          
          1. Substitua o array 'automations' pelos dados reais vindos da API
          2. Adicione integração com player de vídeo real
          3. Implemente lógica de execução de automações
          4. Conecte com sistema de pagamento para automações premium
          5. Adicione filtros avançados (preço, dificuldade, rating)
          6. Implemente sistema de favoritos
          7. Adicione paginação para grandes volumes de dados
        */}
      </div>

      {/* Video Modal - Placeholder for real video player */}
      <AnimatePresence>
        {showVideoModal && selectedAutomation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-bg/90 backdrop-blur-sm"
            onClick={() => setShowVideoModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-4xl cyber-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-tech font-bold text-white">
                  {selectedAutomation.name}
                </h3>
                <button
                  onClick={() => setShowVideoModal(false)}
                  className="p-2 hover:bg-cyber-blue/20 rounded-lg transition-colors text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
              
              {/* Video Player com design futurista */}
                <div className="aspect-video bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 rounded-lg flex items-center justify-center mb-6 overflow-hidden">
                  <video
                    className="w-full h-full object-cover"
                    controls
                    src={selectedAutomation.videoUrl}
                  />
                </div>

              {/* Features List */}
              <div className="space-y-3">
                <h4 className="text-lg font-tech font-semibold text-cyber-blue">
                  Recursos inclusos:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedAutomation.features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-cyber-green" />
                      <span className="text-gray-300 font-tech">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}