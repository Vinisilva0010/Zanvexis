'use client'

import { useState, useEffect, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'
import { 
  Play, 
  Eye, 
  Star, 
  Search, 
  Zap, 
  Users, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  DollarSign
} from 'lucide-react'
import type { Automation } from '@/app/automacoes-pro/data'
import { automations as automationsData } from '@/app/automacoes-pro/data'

function AutomacoesEmergencyContent() {
  const searchParams = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState('todas')
  const [searchTerm, setSearchTerm] = useState('')
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [selectedAutomation, setSelectedAutomation] = useState<Automation | null>(null)
  
  // Sistema de emergência
  const emergencyMode = searchParams?.get('emergency') === 'true'
  const emergencyToken = searchParams?.get('token')
  const [emergencyUser] = useState({
    email: 'vns.pontual77@gmail.com',
    plan: 'premium',
    emergency: true
  })

  const automations: Automation[] = automationsData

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

  const handleExecuteAutomation = async (automation: Automation) => {
    console.log('🚨 EMERGENCY MODE - Executing automation:', automation.name)
    
    // Em modo de emergência, temos acesso direto
    if (emergencyMode && automation.price === 'Premium') {
      try {
        if (automation.isPremiumExternal) {
          console.log('🔑 Acessando automação externa em modo emergência')
          
          // Usar token de emergência ou gerar um temporário
          const token = emergencyToken || `emergency_${Date.now()}`
          const url = `${automation.automationUrl}?token=${token}&source=zanvexis&premium=true&emergency=true&user=${encodeURIComponent(emergencyUser.email)}`
          
          console.log('✅ Abrindo automação externa em modo emergência')
          window.open(url, '_blank', 'noopener,noreferrer')
          return
        }
      } catch (error) {
        console.error('❌ Erro no modo emergência:', error)
        alert('Erro temporário. Tente novamente.')
        return
      }
    }

    // Lógica original para automações normais
    const url = automation.automationUrl
    if (url) {
      const isExternal = /^https?:\/\//i.test(url)
      if (isExternal) {
        window.open(url, '_blank', 'noopener,noreferrer')
      } else {
        window.location.href = url
      }
    } else {
      alert('Link da automação não configurado.')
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
        
        {/* Emergency Mode Banner */}
        {emergencyMode && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-red-400" />
              <div>
                <h3 className="text-red-400 font-tech font-semibold">
                  🚨 Modo de Emergência Ativo
                </h3>
                <p className="text-gray-300 text-sm">
                  Você está usando acesso temporário Premium. Sistema normal será restaurado em breve.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-cyber font-bold text-white mb-6">
            Catálogo de <span className="text-cyber-blue">Automações</span>
            {emergencyMode && <span className="text-red-400"> (Emergency)</span>}
          </h1>
          <p className="text-xl text-gray-400 font-tech max-w-3xl mx-auto leading-relaxed">
            Descubra automações prontas para transformar seu negócio.
            {emergencyMode ? ' Acesso Premium garantido!' : ' Soluções testadas e aprovadas.'}
          </p>
        </motion.div>

        {/* User Status */}
        {emergencyMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="cyber-card">
              <div className="flex items-center gap-3 mb-4">
                <DollarSign className="h-6 w-6 text-cyber-green" />
                <h2 className="text-xl font-cyber font-bold text-white">Status Premium</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Usuário</div>
                  <div className="font-tech font-semibold text-cyber-green">
                    ✅ {emergencyUser.email}
                  </div>
                </div>
                
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Plano</div>
                  <div className="font-tech font-semibold text-cyber-blue">
                    🎯 PREMIUM (Emergency)
                  </div>
                </div>
                
                <div className="bg-dark-surface/50 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Acesso</div>
                  <div className="font-tech font-semibold text-cyber-green">
                    🔓 TOTAL
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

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
          {filteredAutomations.map((automation, index) => {
            const Icon = automation.icon
            const isPremiumAccessible = emergencyMode || automation.price !== 'Premium'
            
            return (
              <motion.div
                key={automation.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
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
                    {emergencyMode && automation.price === 'Premium' && (
                      <span className="ml-1 text-cyber-green">✓</span>
                    )}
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
                  <div className="flex space-x-3 pt-4 border-t border-cyber-blue/20">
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
                    
                    <button
                      onClick={() => handleExecuteAutomation(automation)}
                      disabled={!isPremiumAccessible}
                      className={`px-6 py-3 flex items-center space-x-2 rounded-lg font-tech font-medium transition-all duration-300 ${
                        isPremiumAccessible
                          ? 'cyber-button'
                          : 'bg-gray-600/50 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Zap className="h-4 w-4" />
                      <span>
                        {isPremiumAccessible ? 'Executar' : 'Premium'}
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Instructions for Emergency Mode */}
        {emergencyMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card mt-12"
          >
            <h2 className="text-xl font-cyber font-bold text-white mb-6">
              🚨 Instruções do Modo Emergência
            </h2>
            
            <div className="space-y-4 text-sm font-tech text-gray-300">
              <div>
                <h3 className="text-cyber-blue font-semibold mb-2">✅ O que funciona:</h3>
                <ul className="ml-4 space-y-1">
                  <li>• Todas as automações Premium estão liberadas</li>
                  <li>• Acesso direto sem necessidade de login</li>
                  <li>• Sistema de tokens de emergência ativo</li>
                  <li>• Funcionamento por 24 horas</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-cyber-blue font-semibold mb-2">⚠️ Limitações temporárias:</h3>
                <ul className="ml-4 space-y-1">
                  <li>• Sistema de autenticação normal em manutenção</li>
                  <li>• API Keys não são geradas automaticamente</li>
                  <li>• Algumas funcionalidades podem estar limitadas</li>
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default function AutomacoesEmergencyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-white">Carregando automações...</div>
    </div>}>
      <AutomacoesEmergencyContent />
    </Suspense>
  )
}
