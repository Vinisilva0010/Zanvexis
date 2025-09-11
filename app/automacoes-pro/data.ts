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