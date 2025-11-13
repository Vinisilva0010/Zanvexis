'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import CheckoutButton from '@/app/components/CheckoutButton'
import { 
  Check, 
  Crown, 
  Wand2, 
  ArrowRight,
  Headphones,
  Rocket,
  Gift
} from 'lucide-react'

// Mapeamento de automações para nomes amigáveis
const automationNames: Record<string, string> = {
  'analytics-pro': 'Analytics Pro',
  'chatbot-ia': 'Chatbot IA',
  'sistema-estoque': 'Sistema de Estoque',
  'gerador-certificados': 'Gerador de Certificados',
  'email-marketing': 'Email Marketing',
  'landing-pages': 'Landing Pages',
  'qr-codes': 'QR Codes Avançados',
  'contratos': 'Gerador de Contratos',
  'relatorios': 'Relatórios Automáticos',
  'tarefas': 'Organizador de Tarefas'
}
export default function PlanosPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')
  const [upgradeContext, setUpgradeContext] = useState<{
    automationId: string
    reason: string
    source: string
  } | null>(null)
  const [highlightPremium, setHighlightPremium] = useState(false)
  const professionalPriceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_PROFESSIONAL_ID
  const router = useRouter()

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const automationId = urlParams.get('upgrade')
    const reason = urlParams.get('reason')
    const source = urlParams.get('source')
    if (automationId && reason) {
      setUpgradeContext({
        automationId,
        reason,
        source: source || 'unknown'
      })
      setHighlightPremium(true)
      setTimeout(() => {
        const premiumElement = document.getElementById('premium-plan')
        if (premiumElement) {
          premiumElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          })
        }
      }, 1000)
    }
  }, [])
  // Handler para sucesso do pagamento
  const handlePaymentSuccess = (planName: string) => {
    if (upgradeContext?.automationId) {
      router.push(`/premium-dashboard?welcome=true&automation=${upgradeContext.automationId}`)
    } else {
      router.push('/premium-dashboard?welcome=true')
    }
  }

  const plans = [
    {
      name: "Free",
      description: "Comece gratuitamente com nossa seleção essencial",
      icon: Gift,
      color: "from-emerald-500 to-teal-600",
      borderColor: "border-emerald-500/30",
      popular: true,
      prices: {
        monthly: 0,
        yearly: 0
      },
      features: [
        "10 agentes de automação incluídos",
        "Analytics.pro - Análise inteligente de planilhas",
        "Chatbot-IA treinável para sites",
        "Gerador de certificados profissionais",
        "Gerador de contratos personalizados",
        "Gerador de landing pages otimizadas",
        "Gerador de QR codes avançados",
        "Sistema de controle de estoque",
        "Gerador de email marketing",
        "Organizador de tarefas e projetos",
        "Gerador de relatórios automáticos",
        "Suporte via comunidade Discord",
        "Tutoriais e documentação completa",
        "1GB de armazenamento"
      ],
    },
    {
      name: "Professional",
      description: "Plano recomendado para profissionais e equipes que querem mais poder e recursos",
      icon: Crown,
      color: "from-cyber-blue to-cyber-purple",
      borderColor: "border-cyber-blue/60",
      popular: false,
      prices: {
        monthly: 10,     // Agora US$ 10
        yearly: 100      // Mantido valor anual proporcional (~10% de desconto opcional)
      },
      features: [
        "Todos os agentes do plano Free",
        "15+ agentes premium exclusivos",
        "Integrações com WhatsApp Business",
        "API completa para desenvolvedores",
        "Automações com IA avançada",
        "Templates premium personalizáveis",
        "Analytics avançados e relatórios",
        "Suporte prioritário via chat",
        "Até 5 usuários por conta",
        "10GB de armazenamento",
        "Webhooks customizados",
        "Backup automático diário",
        "Histórico ilimitado de execuções",
        "White-label (remover marca Zanvexis)"
      ],
    },
    {
      name: "Enterprise",
      description: "Plano empresarial avançado - EM BREVE",
      icon: Wand2,
      color: "from-cyber-purple to-cyber-pink",
      borderColor: "border-cyber-purple/60",
      popular: false,
      prices: {
        monthly: null,
        yearly: null
      },
      features: [
        "Recursos corporativos avançados",
        "Consultoria e integrações customizadas",
        "SLA dedicado",
        "Mais novidades em breve..."
      ],
      soon: true
    }
  ].filter(plan => plan.name !== "Enterprise" || plan.soon)

  return (
    <div className="min-h-screen pt-20 bg-dark-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl lg:text-6xl font-cyber font-bold text-white mb-6">
            Escolha seu <span className="text-cyber-blue">Plano</span>
          </h1>
          <p className="text-xl text-gray-400 font-tech max-w-3xl mx-auto leading-relaxed mb-8">
            Soluções para todos os perfis. Faça um upgrade quando quiser!
          </p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            const price = plan.prices.monthly
            return (
              <motion.div
                key={plan.name}
                id={plan.name === 'Professional' ? 'premium-plan' : undefined}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative cyber-card ${plan.popular ? 'ring-2 ring-cyber-purple scale-105 lg:scale-110' : ''} hover:scale-105 transition-all duration-300`}
              >
                {plan.soon && (
                  <div className="absolute top-4 right-4 px-4 py-2 bg-yellow-600/80 rounded-full text-white font-tech font-bold">Em Breve</div>
                )}
                <div className="text-center mb-8">
                  <div className={`inline-flex p-4 bg-gradient-to-r ${plan.color} bg-opacity-20 rounded-2xl mb-4`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-cyber font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 font-tech">{plan.description}</p>
                </div>
                {plan.prices.monthly !== null ? (
                  <div className="text-center mb-8">
                    <span className="text-4xl font-cyber font-bold text-white">
                      {plan.prices.monthly === 0 ? "Grátis" : `US$ ${plan.prices.monthly}/mês`}
                    </span>
                  </div>
                ) : (
                  <div className="text-center mb-8">
                    <span className="text-2xl font-cyber text-cyber-yellow font-bold">EM BREVE</span>
                  </div>
                )}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-cyber-green flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 font-tech text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                {!plan.soon &&
                  (plan.name === 'Professional' ? (
                    professionalPriceId ? (
                      <CheckoutButton
                        priceId={professionalPriceId}
                        planName="Professional"
                        onSuccess={() => handlePaymentSuccess("Professional")}
                        className="w-full py-4 px-6 rounded-lg font-tech font-bold transition-all duration-300 cyber-button-glow"
                      >
                        <span className="flex items-center justify-center space-x-2">
                          <span>Assinar Professional</span>
                          <ArrowRight className="h-5 w-5" />
                        </span>
                      </CheckoutButton>
                    ) : (
                      <div className="w-full py-4 px-6 rounded-lg font-tech font-bold border border-cyber-pink/40 text-cyber-pink bg-cyber-pink/5 text-center">
                        Configuração Stripe indisponível. Contate o suporte.
                      </div>
                    )
                  ) : (
                    <button
                      onClick={() => router.push('/cadastro')}
                      className="w-full py-4 px-6 rounded-lg font-tech font-bold transition-all duration-300 cyber-button"
                    >
                      <span className="flex items-center justify-center space-x-2">
                        <span>Começar Grátis</span>
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    </button>
                  ))
                }
                <div className="text-center mt-4">
                  <span className="text-xs text-gray-500 font-tech">
                    30 dias de garantia de satisfação
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
