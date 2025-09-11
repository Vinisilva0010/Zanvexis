import { useState, useEffect } from 'react'
import { SetupManager } from '@/src/utils/setupManager'

export const useSetup = () => {
  const [setupCards, setSetupCards] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Carregar cards do setup
  const loadSetupCards = () => {
    setIsLoading(true)
    const cards = SetupManager.getSetupCards()
    setSetupCards(cards)
    setIsLoading(false)
  }

  // Adicionar card ao setup
  const addCardToSetup = (automation: any) => {
    const success = SetupManager.addCardToSetup(automation)
    if (success) {
      loadSetupCards() // Recarregar a lista
    }
    return success
  }

  // Remover card do setup
  const removeCardFromSetup = (cardId: string) => {
    SetupManager.removeCardFromSetup(cardId)
    loadSetupCards() // Recarregar a lista
  }

  // Verificar se card está no setup
  const isCardInSetup = (cardId: string) => {
    return SetupManager.isCardInSetup(cardId)
  }

  // Limpar setup
  const clearSetup = () => {
    SetupManager.clearSetup()
    loadSetupCards()
  }

  useEffect(() => {
    loadSetupCards()
  }, [])

  return {
    setupCards,
    isLoading,
    addCardToSetup,
    removeCardFromSetup,
    isCardInSetup,
    clearSetup,
    refreshSetup: loadSetupCards
  }
}