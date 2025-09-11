'use client'

import { useState, useEffect } from 'react'
import { useRouter } from "next/navigation"
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Play, Eye, Star, Zap, Users, Clock, Trash2, PlayCircle, Settings } from 'lucide-react'

export default function SetupPage() {
  const [setupCards, setSetupCards] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [executingSetup, setExecutingSetup] = useState(false)
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [selectedAutomation, setSelectedAutomation] = useState<any>(null)
  const router = useRouter()

  // Função para carregar cards do setup
  const loadSetupCards = () => {
    try {
      const stored = localStorage.getItem('zanvexis_setup_cards')
      const cards = stored ? JSON.parse(stored) : []
      setSetupCards(cards)
      setIsLoading(false)
    } catch (error) {
      console.error('Erro ao carregar setup:', error)
      setSetupCards([])
      setIsLoading(false)
    }
  }

  // Função para remover card do setup
  const removeCardFromSetup = (cardId: number) => {
    try {
      const existingCards = setupCards.filter(card => card.id !== cardId)
      localStorage.setItem('zanvexis_setup_cards', JSON.stringify(existingCards))
      setSetupCards(existingCards)
    } catch (error) {
      console.error('Erro ao remover card:', error)
    }
  }

  // Função para limpar setup
  const clearSetup = () => {
    try {
      localStorage.removeItem('zanvexis_setup_cards')
      setSetupCards([])
    } catch (error) {
      console.error('Erro ao limpar setup:', error)
    }
  }

  // Carregar cards no início
  useEffect(() => {
    loadSetupCards()
  }, [])

  const handleExecuteAutomation = (automation: any) => {
    const url = automation.automationUrl
    if (url) {
      const isExternal = /^https?:\/\//i.test(url)
      if (isExternal) {
        window.open(url, '_blank', 'noopener,noreferrer')
      } else {
        router.push(url)
      }
    } else {
      alert('Link da automação não configurado.')
    }
  }

  const handleExecuteSetup = async () => {
    if (setupCards.length === 0) {
      alert('Adicione automações ao seu setup primeiro!')
      return
    }

    if (confirm(`Executar todas as ${setupCards.length} automações do seu setup?`)) {
      setExecutingSetup(true)
      
      // Executar cada automação
      for (let i = 0; i < setupCards.length; i++) {
        const automation = setupCards[i]
        await handleExecuteAutomation(automation)
        
        // Delay entre execuções
        if (i < setupCards.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 2000))
        }
      }
      
      setExecutingSetup(false)
      alert('Setup executado com sucesso!')
    }
  }

  const handleClearSetup = () => {
    if (confirm('Limpar todo o setup? Esta ação não pode ser desfeita.')) {
      clearSetup()
    }
  }

  const handleRemoveCard = (cardId: number, automationName: string) => {
    if (confirm(`Remover "${automationName}" do seu setup?`)) {
      removeCardFromSetup(cardId)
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

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyber-blue mx-auto mb-4"></div>
          <p className="text-gray-400 font-tech">Carregando seu setup...</p>
        </div>
      </div>
    )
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
        Seu Setup <span className="text-cyber-blue">Personalizado</span>
      </h1>
      <p className="text-xl text-gray-400 font-tech max-w-4xl mx-auto leading-relaxed mb-8">
        {setupCards.length === 0 
          ? "Organize suas automações favoritas em um fluxo de trabalho personalizado. Adicione, ordene e execute suas ferramentas em sequência para máxima produtividade."
          : `${setupCards.length} automação${setupCards.length !== 1 ? 'ões' : ''} organizadas no seu fluxo de trabalho personalizado. Execute individualmente ou todas em sequência.`
        }
      </p>
      
      {/* Como Funciona - só aparece quando setup está vazio */}
      {setupCards.length === 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
          <div className="bg-dark-surface/50 border border-cyber-green/30 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">📝</div>
            <h3 className="text-lg font-tech font-bold text-cyber-green mb-2">
              1. Adicione Automações
            </h3>
            <p className="text-gray-400 text-sm">
              Visite o catálogo de automações e clique no botão "+" para adicionar suas favoritas ao setup.
            </p>
          </div>
          
          <div className="bg-dark-surface/50 border border-cyber-blue/30 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">🔄</div>
            <h3 className="text-lg font-tech font-bold text-cyber-blue mb-2">
              2. Organize seu Fluxo
            </h3>
            <p className="text-gray-400 text-sm">
              Suas automações aparecerão aqui numeradas em ordem. Gerencie e remova conforme necessário.
            </p>
          </div>
          
          <div className="bg-dark-surface/50 border border-cyber-purple/30 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="text-lg font-tech font-bold text-cyber-purple mb-2">
              3. Execute em Sequência
            </h3>
            <p className="text-gray-400 text-sm">
              Use o botão "Executar Setup" para rodar todas suas automações automaticamente.
            </p>
          </div>
        </div>
      )}

      {/* Estatísticas do Setup - só aparece quando tem automações */}
      {setupCards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8">
          <div className="bg-dark-surface/30 border border-cyber-blue/30 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-cyber-blue mb-1">
              {setupCards.length}
            </div>
            <div className="text-sm text-gray-400 font-tech">
              Automações
            </div>
          </div>
          
          <div className="bg-dark-surface/30 border border-cyber-green/30 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-cyber-green mb-1">
              {setupCards.filter(card => card.price === 'Grátis').length}
            </div>
            <div className="text-sm text-gray-400 font-tech">
              Gratuitas
            </div>
          </div>
          
          <div className="bg-dark-surface/30 border border-cyber-purple/30 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-cyber-purple mb-1">
              {setupCards.filter(card => card.price === 'Premium').length}
            </div>
            <div className="text-sm text-gray-400 font-tech">
              Premium
            </div>
          </div>
          
          <div className="bg-dark-surface/30 border border-cyber-yellow/30 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-cyber-yellow mb-1">
              {Math.round(setupCards.reduce((acc, card) => acc + (card.rating || 4.5), 0) / setupCards.length * 10) / 10 || 0}
            </div>
            <div className="text-sm text-gray-400 font-tech">
              Rating Médio
            </div>
          </div>
        </div>
      )}

      {/* Dicas de Uso */}
      <div className="bg-gradient-to-r from-cyber-blue/5 to-cyber-purple/5 border border-cyber-blue/20 rounded-lg p-6 max-w-4xl mx-auto">
        <h3 className="text-lg font-tech font-bold text-cyber-blue mb-4 text-center">
          {setupCards.length === 0 ? "💡 Dicas para Começar" : "💡 Dicas de Uso"}
        </h3>
        
        {setupCards.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-400 font-tech mb-4">
              Comece explorando nossas automações gratuitas e premium para criar seu primeiro setup personalizado.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => router.push('/automacoes')}
                className="px-6 py-2 bg-cyber-green/20 border border-cyber-green/30 rounded-lg text-cyber-green hover:bg-cyber-green/10 transition-all duration-300 font-tech text-sm"
              >
                Automações Gratuitas
              </button>
              <button
                onClick={() => router.push('/automacoes-pro')}
                className="px-6 py-2 bg-cyber-blue/20 border border-cyber-blue/30 rounded-lg text-cyber-blue hover:bg-cyber-blue/10 transition-all duration-300 font-tech text-sm"
              >
                Automações Premium
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="flex items-start space-x-3">
              <div className="text-cyber-blue mt-1">⚡</div>
              <div>
                <span className="text-gray-300 font-tech text-sm">
                  <strong>Execução Individual:</strong> Clique em "Executar" em cada card para usar uma automação específica
                </span>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-cyber-purple mt-1">🔄</div>
              <div>
                <span className="text-gray-300 font-tech text-sm">
                  <strong>Execução em Lote:</strong> Use "Executar Setup" para rodar todas as automações automaticamente
                </span>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-cyber-green mt-1">🗑️</div>
              <div>
                <span className="text-gray-300 font-tech text-sm">
                  <strong>Gerenciar:</strong> Remova automações clicando no ícone de lixeira em cada card
                </span>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-cyber-yellow mt-1">📋</div>
              <div>
                <span className="text-gray-300 font-tech text-sm">
                  <strong>Ordem:</strong> As automações são executadas na ordem que aparecem (1, 2, 3...)
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>

        {/* Setup Actions */}
        {setupCards.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center mb-8 gap-4"
          >
            <button
              onClick={handleExecuteSetup}
              disabled={executingSetup}
              className="cyber-button px-8 py-4 flex items-center space-x-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PlayCircle className="h-6 w-6" />
              <span>{executingSetup ? 'Executando...' : 'Executar Todo Setup'}</span>
            </button>
            
            <button
              onClick={() => router.push('/automacoes-pro')}
              className="px-8 py-4 bg-dark-surface/50 border border-cyber-blue/30 rounded-lg text-cyber-blue hover:bg-cyber-blue/10 hover:border-cyber-blue/60 transition-all duration-300 flex items-center space-x-2 font-tech font-medium text-lg"
            >
              <Settings className="h-6 w-6" />
              <span>Adicionar Mais</span>
            </button>
            
            <button
              onClick={handleClearSetup}
              className="px-8 py-4 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-900/30 hover:border-red-500/60 transition-all duration-300 flex items-center space-x-2 font-tech font-medium text-lg"
            >
              <Trash2 className="h-6 w-6" />
              <span>Limpar Setup</span>
            </button>
          </motion.div>
        )}

        {/* Setup Cards */}
        {setupCards.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {setupCards.map((automation, index) => {
              const Icon = () => <div className="text-2xl">🤖</div>
              return (
                <motion.div
                  key={automation.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="cyber-card group hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-cyber-blue/20 relative"
                >
                  {/* Número de ordem */}
                  <div className="absolute top-4 left-4 bg-cyber-blue/20 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center text-cyber-blue font-tech font-bold text-sm z-10">
                    {index + 1}
                  </div>

                  {/* Botão remover */}
                  <button
                    onClick={() => handleRemoveCard(automation.id, automation.name)}
                    className="absolute top-4 right-4 bg-red-900/20 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center text-red-400 hover:bg-red-900/40 transition-colors z-10"
                    title="Remover do setup"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  {/* Thumbnail */}
                  <div className="relative mb-6 overflow-hidden rounded-lg">
                    <Image
                      src={automation.thumbnail || '/placeholder.jpg'}
                      alt={automation.name}
                      width={400}
                      height={192}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                    
                    {/* Price Badge */}
                    <div className={`absolute bottom-4 right-4 px-3 py-1 bg-dark-bg/80 backdrop-blur-sm rounded-full text-sm font-tech font-semibold ${getPriceColor(automation.price || 'Grátis')}`}>
                      {automation.price || 'Grátis'}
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
                          <div className="h-6 w-6 text-cyber-blue flex items-center justify-center text-xl">
  🤖
</div>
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
                      {(automation.tags || []).map((tag: string, tagIndex: number) => (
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
                        <span>{automation.rating || '4.5'}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{automation.users || '1k'}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{automation.duration || '5 min'}</span>
                      </div>
                      <div className={`font-medium ${getDifficultyColor(automation.difficulty || 'Fácil')}`}>
                        {automation.difficulty || 'Fácil'}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-3 pt-4 border-t border-cyber-blue/20">
                      <button
                        onClick={() => {
                          setSelectedAutomation(automation)
                          setShowVideoModal(true)
                        }}
                        className="flex-1 flex items-center justify-center space-x-2 py-3 bg-dark-surface/50 border border-cyber-blue/30 rounded-lg text-cyber-blue hover:bg-cyber-blue/10 hover:border-cyber-blue/60 transition-all duration-300"
                      >
                        <Eye className="h-4 w-4" />
                        <span className="font-tech font-medium">Vídeo</span>
                      </button>
                      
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
            })}
          </motion.div>
        ) : (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="space-y-6">
              <div className="text-8xl">🛠️</div>
              <h3 className="text-3xl font-tech font-bold text-white">
                Setup Vazio
              </h3>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
                Seu setup está esperando por automações incríveis! Vá até o catálogo e adicione suas ferramentas favoritas para criar o fluxo de trabalho perfeito.
              </p>
              <button
                onClick={() => router.push('/automacoes-pro')}
                className="cyber-button px-8 py-4 text-lg mt-8"
              >
                Explorar Automações
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Video Modal */}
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
            
            {/* Video Player */}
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
                {(selectedAutomation.features || []).map((feature: string, index: number) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="h-5 w-5 text-cyber-green">✓</div>
                    <span className="text-gray-300 font-tech">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}