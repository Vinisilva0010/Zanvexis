import type { ComponentType } from 'react'
import { 
  Users, 
  ShoppingCart, 
  Mail, 
  Database, 
  MessageSquare,
  DollarSign,
  Calculator,
  PieChart,
  TrendingUp,
  Smartphone,
  Bot,
  FileText,
  BarChart3,
  Zap,
  Calendar,
  Shield,
  Lightbulb,
  FolderKanban
} from 'lucide-react'

export type PriceType = 'Grátis' | 'Premium' | 'Enterprise'
export type DifficultyType = 'Fácil' | 'Médio' | 'Avançado'

export interface Automation {
  id: number
  name: string
  description: string
  category: string
  categoryId: string
  icon: ComponentType<React.SVGProps<SVGSVGElement>>
  rating: number
  users: string
  duration: string
  difficulty: DifficultyType
  tags: string[]
  price: PriceType
  videoUrl: string
  automationUrl: string
  thumbnail: string
  features: string[]
  isPremiumExternal?: boolean // Nova propriedade para automações externas
}

export const slugify = (value: string): string => {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const automationsRaw = [
  {
    id: 1,
    name: "Analytics Pro",
    description: "Transforme suas planilhas Excel em análises poderosas com visualizações modernas e insights automáticos.",
    category: "Análise",
    icon: Users,
    rating: 4.9,
    users: "2.3k",
    duration: "5 min",
    difficulty: "Fácil" as const,
    tags: ["IA", "CRM", "Analytics"],
    price: "Premium" as const,
    videoUrl: "/videos/ANALITYPRO.mp4",
    automationUrl: "/automacoes/analytics-pro",
    thumbnail: "/image/image105.png",
    features: [
      "Upload de Excel/CSV automático",
      "Análise de dados com IA",
      "Gráficos e visualizações modernas",
      "Relatórios profissionais prontos",
      "Insights inteligentes automáticos",
      "Download em múltiplos formatos"
    ]
  },
  {
    id: 2,
    name: "Organizador Financeiro Pro",
    description: "PWA completa para gestão financeira pessoal com modo escuro, funcionamento offline e relatórios avançados com IA.",
    category: "Finanças",
    icon: DollarSign,
    rating: 4.8,
    users: "1.8k",
    duration: "Instante",
    difficulty: "Fácil" as const,
    tags: ["PWA", "Finanças", "Offline", "Móvel"],
    price: "Premium" as const,
    videoUrl: "/videos/financeiro-demo.mp4", // Placeholder - adicionar vídeo real
    automationUrl: "https://organizar-financas.vercel.app/",
    thumbnail: "/image/image6.png", // Usando imagem existente temporariamente
    isPremiumExternal: true,
    features: [
      "📱 PWA instalável no celular",
      "🌓 Modo escuro elegante",
      "💾 Funciona 100% offline",
      "📊 Gráficos e relatórios visuais",
      "💰 Controle de gastos fixos e variáveis",
      "🎯 Sistema inteligente de limites",
      "📈 Histórico completo com filtros",
      "⚙️ Backup automático de dados",
      "🔄 Acúmulo de sobras entre meses",
      "📱 Interface responsiva moderna"
    ]
  },
  {
    id: 3,
    name: "CRM Inteligente",
    description: "Sistema completo de gestão de clientes com automação de follow-up e análise de vendas.",
    category: "Vendas",
    icon: Users,
    rating: 4.7,
    users: "3.1k",
    duration: "10 min",
    difficulty: "Médio" as const,
    tags: ["CRM", "Vendas", "Automação"],
    price: "Premium" as const,
    videoUrl: "/videos/automacao2.mp4",
    automationUrl: "/automacoes/crm-inteligente", 
    thumbnail: "/image/image2.png",
    features: [
      "Gestão completa de contatos",
      "Automação de e-mails",
      "Pipeline de vendas visual",
      "Relatórios de conversão",
      "Integração com WhatsApp",
      "Notificações inteligentes"
    ]
  },
  {
    id: 4,
    name: "E-commerce Analytics",
    description: "Monitore suas vendas online com dashboards em tempo real e previsões de demanda.",
    category: "E-commerce", 
    icon: ShoppingCart,
    rating: 4.9,
    users: "1.9k",
    duration: "8 min",
    difficulty: "Médio" as const,
    tags: ["E-commerce", "Analytics", "Vendas"],
    price: "Premium" as const,
    videoUrl: "/videos/automacao3.mp4",
    automationUrl: "/automacoes/ecommerce-analytics",
    thumbnail: "/image/image33.png",
    features: [
      "Dashboard de vendas em tempo real",
      "Análise de produtos mais vendidos",
      "Previsão de estoque inteligente",
      "Métricas de conversão",
      "Relatórios de performance",
      "Integração com principais plataformas"
    ]
  },
  {
    id: 5,
    name: "WhatsApp Bot Pro",
    description: "Chatbot inteligente para WhatsApp com IA avançada, resposta automática e gestão de leads 24/7.",
    category: "Atendimento",
    icon: Bot,
    rating: 4.9,
    users: "5.2k",
    duration: "15 min",
    difficulty: "Médio" as const,
    tags: ["WhatsApp", "Chatbot", "IA", "Leads"],
    price: "Premium" as const,
    videoUrl: "/videos/boot video.mp4",
    automationUrl: "https://whatsapp-bot-pro.vercel.app/",
    thumbnail: "/image/image101.png",
    isPremiumExternal: true,
    features: [
      "🤖 IA conversacional avançada",
      "📱 Integração nativa WhatsApp Business",
      "🎯 Qualificação automática de leads",
      "📊 Dashboard de conversas em tempo real",
      "🔄 Fluxos de conversa personalizáveis",
      "📈 Analytics detalhado de performance",
      "🕐 Atendimento 24/7 automatizado",
      "💾 Backup completo de conversas"
    ]
  },
  {
    id: 6,
    name: "Gerador de Contratos IA",
    description: "Crie contratos jurídicos profissionais com inteligência artificial em segundos. Templates para todos os tipos.",
    category: "Jurídico",
    icon: FileText,
    rating: 4.7,
    users: "2.8k",
    duration: "5 min",
    difficulty: "Fácil" as const,
    tags: ["Contratos", "Jurídico", "IA", "Templates"],
    price: "Premium" as const,
    videoUrl: "/videos/Simulador juridico.mp4",
    automationUrl: "/automacoes/gerador-contratos",
    thumbnail: "/image/image104.png",
    features: [
      "⚖️ Templates jurídicos validados",
      "🤖 Geração com IA avançada",
      "📄 +50 tipos de contratos",
      "✅ Revisão automática de cláusulas",
      "📋 Personalização completa",
      "💾 Biblioteca de contratos salvos"
    ]
  },
  {
    id: 7,
    name: "Marketing Analytics Pro",
    description: "Análise avançada de campanhas de marketing com ROI, attribution modeling e insights automáticos.",
    category: "Marketing",
    icon: BarChart3,
    rating: 4.8,
    users: "3.5k",
    duration: "12 min",
    difficulty: "Avançado" as const,
    tags: ["Marketing", "Analytics", "ROI", "Campanhas"],
    price: "Premium" as const,
    videoUrl: "/videos/ANALITYPRO.mp4",
    automationUrl: "https://marketing-analytics-pro.vercel.app/",
    thumbnail: "/image/image105.png",
    isPremiumExternal: true,
    features: [
      "📊 ROI tracking em tempo real",
      "🎯 Attribution modeling avançado",
      "📈 Previsão de performance",
      "🔄 Integração com Google Ads, Facebook",
      "📱 Dashboard mobile responsivo",
      "🤖 Insights automáticos por IA"
    ]
  },
  {
    id: 8,
    name: "Automação de Email Marketing",
    description: "Suite completa para email marketing com automação inteligente, segmentação e A/B testing.",
    category: "Marketing",
    icon: Mail,
    rating: 4.6,
    users: "4.1k",
    duration: "8 min",
    difficulty: "Médio" as const,
    tags: ["Email", "Marketing", "Automação", "Segmentação"],
    price: "Premium" as const,
    videoUrl: "/videos/automacao1.mp4",
    automationUrl: "https://email-automation-pro.vercel.app/",
    thumbnail: "/image/imageAut.png",
    isPremiumExternal: true,
    features: [
      "📧 Sequências de email automáticas",
      "🎯 Segmentação inteligente",
      "📊 A/B testing integrado",
      "🤖 Otimização por IA",
      "📈 Analytics detalhado",
      "🔄 Integração com CRM"
    ]
  },
  {
    id: 9,
    name: "Agendamento Inteligente",
    description: "Sistema de agendamento com IA que otimiza calendários, envia lembretes e gerencia disponibilidade.",
    category: "Produtividade",
    icon: Calendar,
    rating: 4.5,
    users: "2.9k",
    duration: "10 min",
    difficulty: "Fácil" as const,
    tags: ["Agendamento", "Calendário", "IA", "Produtividade"],
    price: "Premium" as const,
    videoUrl: "/videos/automacao2.mp4",
    automationUrl: "https://smart-scheduling.vercel.app/",
    thumbnail: "/image/image1.png",
    isPremiumExternal: true,
    features: [
      "📅 Otimização inteligente de horários",
      "🔔 Lembretes automáticos",
      "🤖 IA para sugestão de melhores horários",
      "📱 App móvel integrado",
      "🔄 Sincronização com Google Calendar",
      "📊 Relatórios de produtividade"
    ]
  },
  {
    id: 10,
    name: "Security Audit Pro",
    description: "Auditoria de segurança automatizada para websites e aplicações com relatórios detalhados.",
    category: "Segurança",
    icon: Shield,
    rating: 4.9,
    users: "1.7k",
    duration: "20 min",
    difficulty: "Avançado" as const,
    tags: ["Segurança", "Auditoria", "Vulnerabilidades", "Relatórios"],
    price: "Enterprise" as const,
    videoUrl: "/videos/automacao3.mp4",
    automationUrl: "https://security-audit-pro.vercel.app/",
    thumbnail: "/image/image33.png",
    isPremiumExternal: true,
    features: [
      "🔒 Scan completo de vulnerabilidades",
      "📊 Relatórios detalhados de segurança",
      "🛡️ Monitoramento contínuo",
      "🚨 Alertas em tempo real",
      "📋 Compliance checks automáticos",
      "🔧 Recomendações de correção"
    ]
  },
  {
    id: 11,
    name: "Anotador de Ideias Pro",
    description: "Capture, organize e desenvolva suas ideias criativas com sistema inteligente de categorização e lembretes automáticos.",
    category: "Produtividade",
    icon: Lightbulb,
    rating: 4.8,
    users: "2.4k",
    duration: "3 min",
    difficulty: "Fácil" as const,
    tags: ["Ideias", "Criatividade", "Anotações", "Produtividade"],
    price: "Premium" as const,
    videoUrl: "/videos/automacao1.mp4",
    automationUrl: "https://ideias-blond.vercel.app/",
    thumbnail: "/image/image6.png",
    isPremiumExternal: true,
    features: [
      "💡 Captura rápida de ideias",
      "🏷️ Categorização automática inteligente",
      "🔔 Lembretes para desenvolver ideias",
      "🔍 Busca avançada por palavras-chave",
      "📊 Dashboard de produtividade criativa",
      "💾 Backup automático na nuvem",
      "🎨 Interface minimalista e intuitiva",
      "📱 Sincronização entre dispositivos"
    ]
  },
  {
    id: 12,
    name: "Organizador de Projetos Pro",
    description: "Gerencie projetos complexos com quadros Kanban, timeline inteligente e colaboração em tempo real com sua equipe.",
    category: "Gestão",
    icon: FolderKanban,
    rating: 4.9,
    users: "3.7k",
    duration: "8 min",
    difficulty: "Médio" as const,
    tags: ["Projetos", "Kanban", "Gestão", "Equipe", "Timeline"],
    price: "Premium" as const,
    videoUrl: "/videos/automacao2.mp4",
    automationUrl: "https://organizador-projetos-three.vercel.app/",
    thumbnail: "/image/image105.png",
    isPremiumExternal: true,
    features: [
      "📋 Quadros Kanban personalizáveis",
      "📅 Timeline inteligente de projetos",
      "👥 Colaboração em tempo real",
      "📊 Relatórios de progresso automáticos",
      "⏰ Gestão avançada de prazos",
      "🎯 Definição e tracking de metas",
      "🔔 Notificações inteligentes",
      "📈 Analytics de produtividade da equipe",
      "🌓 Modo escuro incluído",
      "💾 Backup automático de dados"
    ]
  }
] as const

export const automations: Automation[] = (automationsRaw as unknown as Omit<Automation, 'categoryId'>[]).map(a => ({
  ...a,
  categoryId: slugify(a.category),
}))