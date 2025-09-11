export class SetupManager {
  private static readonly STORAGE_KEY = 'zanvexis_setup_cards'
  
  // Adicionar card ao setup
  static addCardToSetup(automation: any): boolean {
    try {
      const existingCards = this.getSetupCards()
      
      // Verificar se o card já existe no setup
      const cardExists = existingCards.some(card => card.id === automation.id)
      
      if (!cardExists) {
        const cardToAdd = {
          ...automation,
          addedAt: new Date().toISOString()
        }
        
        const updatedCards = [...existingCards, cardToAdd]
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedCards))
        return true // Card adicionado com sucesso
      }
      
      return false // Card já existe
    } catch (error) {
      console.error('Erro ao adicionar card ao setup:', error)
      return false
    }
  }
  
  // Obter todos os cards do setup
  static getSetupCards(): any[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error('Erro ao carregar cards do setup:', error)
      return []
    }
  }
  
  // Remover card do setup
  static removeCardFromSetup(cardId: string): void {
    try {
      const existingCards = this.getSetupCards()
      const updatedCards = existingCards.filter(card => card.id !== cardId)
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedCards))
    } catch (error) {
      console.error('Erro ao remover card do setup:', error)
    }
  }
  
  // Verificar se card está no setup
  static isCardInSetup(cardId: string): boolean {
    const setupCards = this.getSetupCards()
    return setupCards.some(card => card.id === cardId)
  }
  
  // Limpar todo o setup
  static clearSetup(): void {
    localStorage.removeItem(this.STORAGE_KEY)
  }
}