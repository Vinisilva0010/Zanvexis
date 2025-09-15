import type { ComponentType } from 'react'
import { FileSpreadsheet } from 'lucide-react'
import { BarChart } from 'lucide-react'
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
    thumbnail: "/image/autorganiza.png",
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
  id: 13,
  name: "Excel Zanvexis Pro",
  description: "Planilhas inteligentes com IA assistente, fórmulas sugeridas automaticamente e gráficos instantâneos. Excel reimaginado para produtividade máxima.",
  category: "Produtividade",
  icon: FileSpreadsheet, // Você precisa importar: import { FileSpreadsheet } from 'lucide-react'
  rating: 4.9,
  users: "4.2k",
  duration: "Instante",
  difficulty: "Fácil" as const,
  tags: ["Excel", "IA", "Planilhas", "Fórmulas", "Gráficos"],
  price: "Premium" as const,
  videoUrl: "/videos/excel-zanvexis-demo.mp4",
  automationUrl: "https://excel-zanvexis.vercel.app/", // Substitua pela URL real quando tiver
  thumbnail: "/image/autexcel.png", // Adicione a imagem da automação
  isPremiumExternal: true,
  features: [
  "IA auxiliar que sugere fórmulas enquanto digita",
  "Gráficos instantâneos com um clique", 
  "Tabelas dinâmicas por arrastar e soltar",
  "Processamento de linguagem natural",
  "Colaboração via links temporários",
  "Todas as fórmulas Excel (SOMA, PROCV, SE, etc)",
  "Export/Import JSON e CSV simplificado",
  "Interface otimizada para produtividade"
]
},
  


 {
  id: 14,
  name: "Power BI Zanvexis Pro",
  description: "Dashboards inteligentes com IA que sugere as melhores visualizações. Upload automático de dados e templates prontos para análise profissional.",
  category: "Análise",
  icon: BarChart, // Você precisa importar: import { BarChart } from 'lucide-react'
  rating: 4.8,
  users: "3.1k",
  duration: "8 min",
  difficulty: "Médio" as const,
  tags: ["Power BI", "Dashboard", "IA", "Analytics", "Visualização"],
  price: "Premium" as const,
  videoUrl: "/videos/powerbi-zanvexis-demo.mp4",
  automationUrl: "https://powerbi-zanvexis.vercel.app/", // Substitua pela URL real quando tiver
  thumbnail: "/image/autpower.png", // Adicione a imagem da automação
  isPremiumExternal: true,
  features: [
    "Upload automático de CSV/Excel com detecção inteligente",
    "Dashboards interativos por arrastar e soltar",
    "IA sugere o melhor gráfico para cada tipo de dado",
    "Filtros avançados com interface simplificada",
    "Templates prontos (vendas, despesas, financeiro)",
    "Exportação profissional em PDF/PNG",
    "Métricas automáticas detectadas pela IA",
    "Interface clara com switches e dropdowns intuitivos"
  ]
},
 



  {
  id: 15,
  name: "SQL Zanvexis Pro",
  description: "Playground SQL inteligente com auto-complete, tradução de linguagem natural para queries e JOINs visuais por arrastar e soltar.",
  category: "Desenvolvimento",
  icon: Database, // Você precisa importar: import { Database } from 'lucide-react'
  rating: 4.7,
  users: "2.8k",
  duration: "10 min",
  difficulty: "Médio" as const,
  tags: ["SQL", "Database", "Query", "IA", "Desenvolvimento"],
  price: "Premium" as const,
  videoUrl: "/videos/sql-zanvexis-demo.mp4",
  automationUrl: "https://sql-zanvexis.vercel.app/", // Substitua pela URL real quando tiver
  thumbnail: "/image/sql-zanvexis.png", // Adicione a imagem da automação
  isPremiumExternal: true,
  features: [
    "Playground SQL emulado com dados de exemplo",
    "Import de CSV para criar tabelas virtuais",
    "Auto-complete inteligente para comandos SQL",
    "Tradução de linguagem natural para queries",
    "JOINs visuais por arrastar tabelas",
    "Histórico de queries com favoritos salvos",
    "Exportação de resultados em CSV/JSON",
    "Interface visual para operações complexas"
  ]
}

] as const

export const automations: Automation[] = (automationsRaw as unknown as Omit<Automation, 'categoryId'>[]).map(a => ({
  ...a,
  categoryId: slugify(a.category),
}))