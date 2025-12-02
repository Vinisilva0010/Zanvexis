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
  FolderKanban,
  Target,
  GraduationCap,
  Activity,
  Briefcase,
  Layers,
  Search,
  BarChart4,
  Coins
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
    id: 1, // Série 200 (Premium)
    name: "Ironclad Contract AI",
    description: "Generate bulletproof freelance contracts and NDAs in seconds. Save thousands on legal fees.",
    category: "Business",
    icon: FileText, // Importe FileText do lucide-react
    rating: 5.0,
    users: "Premium Only", 
    duration: "Instant",
    difficulty: "Fácil",
    tags: ["Legal", "Contracts", "Freelance", "Business"],
    price: "Premium",
    videoUrl: "", 
    automationUrl: "/automacoes-pro/contract-generator",
    thumbnail: "/image/contract-thumb.png", // Crie thumb branca/cinza elegante
    isPremiumExternal: false, 
    features: ["Service Agreements", "Instant PDF Ready", "Legal Protection"]
  },

  {
    id: 2, 
    name: "Digital Course Architect",
    description: "Launch your online course fast. Generates high-converting curriculum, lesson plans, and titles instantly.",
    category: "Business",
    icon: GraduationCap, // Importe GraduationCap do lucide-react
    rating: 5.0,
    users: "Premium Only", 
    duration: "Instant",
    difficulty: "Avançado",
    tags: ["Education", "Passive Income", "Course Creator", "AI"],
    price: "Premium",
    videoUrl: "", 
    automationUrl: "/automacoes-pro/course-architect",
    thumbnail: "/image/course-thumb.png", // Crie uma thumb roxa
    isPremiumExternal: false, 
    features: ["Full Curriculum", "Sales Titles", "Bonus Ideas"]
  },

  {
    id: 3, 
    name: "News Sentiment Oracle",
    description: "Predict market moves before they happen. AI analyzes news and tweets to detect Bullish or Bearish sentiment instantly.",
    category: "Finance",
    icon: Activity, // Importe Activity do lucide-react
    rating: 4.9,
    users: "Premium Only", 
    duration: "Instant",
    difficulty: "Médio",
    tags: ["Crypto", "Stocks", "Trading", "AI Analysis"],
    price: "Premium",
    videoUrl: "", 
    automationUrl: "/automacoes-pro/sentiment-oracle",
    thumbnail: "/image/oracle-thumb.png", // Crie thumb estilo gráfico/radar
    isPremiumExternal: false, 
    features: ["Sentiment Score", "Impact Analysis", "Trend Prediction"]
  },

  {
    id: 4, 
    name: "Resume Fixer AI",
    description: "Get hired faster. Brutal resume feedback + instant rewrites to beat the ATS bots and impress recruiters.",
    category: "Career",
    icon: Briefcase, // Importe Briefcase do lucide-react
    rating: 4.9,
    users: "Premium Only", 
    duration: "Instant",
    difficulty: "Fácil",
    tags: ["Job Search", "Resume", "Career", "AI"],
    price: "Premium",
    videoUrl: "", 
    automationUrl: "/automacoes-pro/resume-fixer",
    thumbnail: "/image/resume-thumb.png",
    isPremiumExternal: false, 
    features: ["ATS Optimization", "Brutal Feedback", "Instant Rewrite"]
  },

  {
  id: 5, // ID da série 200 (Premium)
  name: "Omni-Content Engine",
  description: "Turn 1 idea into 4 weeks of content. Generates Twitter Threads, LinkedIn Posts, TikTok Scripts, and Newsletters instantly.",
  category: "Marketing",
  icon: Layers, // Importe Layers do lucide-react
  rating: 5.0,
  users: "Premium Only", 
  duration: "Multi-Agent",
  difficulty: "Avançado",
  tags: ["AI", "Content", "Productivity", "Business"],
  price: "Premium", // <--- AQUI É PAGO
  videoUrl: "", 
  automationUrl: "/automacoes-pro/omni-engine",
  thumbnail: "/image/omni-thumb.png",
  isPremiumExternal: false, // É interno
  features: ["4-in-1 Generation", "Tone Control", "Platform Optimization"]
},

{
  id: 6, // Série 200 (Premium)
  name: "Cold Outreach Sniper",
  description: "Generate high-converting sales emails instantly. Stop guessing what to write and start booking meetings.",
  category: "Sales",
  icon: Target, // Importe Target do lucide-react
  rating: 5.0,
  users: "Premium Only", 
  duration: "Instant",
  difficulty: "Médio",
  tags: ["Sales", "Email", "B2B", "AI"],
  price: "Premium",
  videoUrl: "", 
  automationUrl: "/automacoes-pro/cold-sniper",
  thumbnail: "/image/sniper-thumb.png",
  isPremiumExternal: false, 
  features: ["3 Strategies", "Subject Line AI", "Persuasion Logic"]
},



{
  id:8,
  name: "SEO Content Scanner",
  description: "Reverse engineer any text to find the most valuable keywords. Instant density analysis for SEO optimization.",
  category: "Marketing",
  icon: Search, // ou BarChart
  rating: 4.8,
  users: "Premium Only",
  duration: "Instant",
  difficulty: "Easy",
  tags: ["Marketing", "SEO", "Content", "Analytics"],
  price: "Premium",
  videoUrl: "",
  automationUrl: "/automacoes-pro/seo-scanner",
  thumbnail: "/image/seo-thumb.png", // Imagem genérica se tiver
  isPremiumExternal: false,
  features: ["Keyword Density", "Competitor Analysis", "Stop-word Filter"]
},
{
  id: 9,
  name: "LTV/CAC Growth Calculator",
  description: "The most important metric for any startup. Visualize your break-even point and unit economics health instantly.",
  category: "Business",
  icon: Calculator, // Importar Calculator do lucide-react
  rating: 5.0,
  users: "Premium Only",
  duration: "Real-time",
  difficulty: "Intermediate",
  tags: ["Startup", "Finance", "Growth", "Metrics"],
  price: "Premium",
  videoUrl: "",
  automationUrl: "/automacoes-pro/ltv-calculator",
  thumbnail: "/image/ltv-thumb.png",
  isPremiumExternal: false,
  features: ["LTV Calculation", "Break-even Chart", "Health Check"]
},

{
  id: 40,
  name: "80/20 Pareto Optimizer",
  description: "The ultimate efficiency tool. Automatically calculate the Pareto Principle to find the top 20% of products or tasks driving revenue.",
  category: "Business",
  icon: BarChart4, // Importar BarChart4 do lucide-react
  rating: 4.9,
  users: "Premium Only",
  duration: "Instant",
  difficulty: "Easy",
  tags: ["Productivity", "Management", "Analytics"],
  price: "Premium",
  videoUrl: "",
  automationUrl: "/automacoes-pro/pareto-analyzer",
  thumbnail: "/image/pareto-thumb.png",
  isPremiumExternal: false,
  features: ["Composed Chart", "Efficiency Ranking", "Auto-Calculation"]
},
{
  id: 41,
  name: "Capital Growth AI",
  description: "Visualize the 'Hockey Stick' growth of your company's treasury using our advanced compound interest engine.",
  category: "Finance",
  icon: Coins, // Importar Coins do lucide-react
  rating: 5.0,
  users: "Premium Only",
  duration: "Real-time",
  difficulty: "Easy",
  tags: ["Finance", "Investment", "Planning"],
  price: "Premium",
  videoUrl: "",
  automationUrl: "/automacoes-pro/growth-simulator",
  thumbnail: "/image/growth-thumb.png",
  isPremiumExternal: false,
  features: ["Exponential Chart", "Wealth Forecasting", "Treasury Mgmt"]
},
{
  id: 7, // Use um ID novo
  name: "Revenue Predictor AI",
  description: "Forecast your company's future revenue using Linear Regression machine learning models based on your historical data.",
  category: "Business",
  icon: TrendingUp, // Importe TrendingUp do lucide-react
  rating: 5.0,
  users: "Premium Only",
  duration: "Real-time",
  difficulty: "Easy",
  tags: ["Finance", "Projections", "AI", "Business"],
  price: "Premium",
  videoUrl: "",
  automationUrl: "/automacoes-pro/revenue-predictor", 
  thumbnail: "/image/revenue-thumb1.png", 
  isPremiumExternal: false,
  features: ["Linear Regression", "Visual Projections", "Instant Calculation"]
},

{
  id: 10,
  name: "Painel de Ativos Financeiros",
  description: "Gerencie seus investimentos em tempo real! Adicione ativos financeiros por código, valide com IA e acompanhe seu portfólio com análises visuais poderosas.",
  category: "Financeiro",
  icon: TrendingUp, // ou DollarSign, BarChart3
  rating: 4.8,
  users: "1.8k",
  duration: "4 min",
  difficulty: "Fácil" as const,
  tags: ["IA", "Financeiro", "Investimentos", "Dashboard", "Validação"],
  price: "Premium" as const,
  videoUrl: "/videos/PAINEL-ATIVOS.mp4",
  automationUrl: "https://dashbords-ativos.vercel.app/", // ajuste para URL real hospedada
  thumbnail: "/image/painel-ativos-financeiros.png",
  isPremiumExternal: true,
},




{
  id: 11,
  name: "Calculadora de Valuation Simplificada",
  description: "Calcule o preço justo de ações com precisão! Analise FCL, taxas de crescimento e desconto, aplique margem de segurança e visualize resultados em dashboard interativo com IA.",
  category: "Financeiro",
  icon: Calculator, // ou DollarSign, TrendingUp
  rating: 4.9,
  users: "1.5k",
  duration: "5 min",
  difficulty: "Médio" as const,
  tags: ["Valuation", "Investimentos", "Análise", "Dashboard", "Financeiro"],
  price: "Premium" as const,
  videoUrl: "/videos/VALUATION-CALC.mp4",
  automationUrl: "https://calc-valuation.vercel.app/", // ajuste URL real
  thumbnail: "/image/calculadora-valuation.png",
  isPremiumExternal: true,
},
{
  id: 12,
  name: "Zanvexis Portfolio Tracker",
  description: "Acompanhe seu portfólio de ações em tempo real! Adicione ativos manualmente, visualize lucros/prejuízos, analise preços atualizados automaticamente via IA e organize sua carteira com tabelas interativas.",
  category: "Financeiro",
  icon: TrendingUp, // ou Wallet, PieChart
  rating: 4.9,
  users: "3.1k",
  duration: "6 min",
  difficulty: "Fácil" as const,
  tags: ["Portfólio", "Ações", "Investimentos", "IA", "Tempo Real", "Dashboard"],
  price: "Premium" as const,
  videoUrl: "/videos/PORTFOLIO-TRACKER.mp4",
  automationUrl: "https://acoes-portifolio.vercel.app/", // ajuste URL real
  thumbnail: "/image/portfolio-tracker.png",
  isPremiumExternal: true,
},

{
  id: 13,
  name: "Calculadora de Lucro Zanvexis",
  description: "Calcule seus lucros com precisão! Insira preços, custos de produto, envio, taxas da plataforma e marketing. Visualize margem de lucro e lucro bruto em tempo real com interface intuitiva.",
  category: "Financeiro",
  icon: DollarSign, // ou Calculator, TrendingUp
  rating: 4.7,
  users: "2.8k",
  duration: "3 min",
  difficulty: "Fácil" as const,
  tags: ["Lucro", "Vendas", "E-commerce", "Margem", "Cálculo"],
  price: "Premium" as const,
  videoUrl: "/videos/CALC-LUCRO.mp4",
  automationUrl: "https://calc-lucro-vendas.vercel.app/", // ajuste URL real
  thumbnail: "/image/calculadora-lucro.png",
  isPremiumExternal: true,
},

{
  id: 14,
  name: "Central do Comprador Zanvexis",
  description: "Organize seus fornecedores em um só lugar! Cadastre, pesquise, edite e gerencie informações de contato, produtos e empresas com interface intuitiva e busca rápida.",
  category: "Gestão",
  icon: ShoppingCart, // ou Users, Package
  rating: 4.8,
  users: "1.9k",
  duration: "5 min",
  difficulty: "Fácil" as const,
  tags: ["Fornecedores", "Gestão", "Compras", "Organização", "Cadastro"],
  price: "Premium" as const,
  videoUrl: "/videos/CENTRAL-COMPRADOR.mp4",
  automationUrl: "https://vendas-organizar.vercel.app/", // ajuste URL real
  thumbnail: "/image/central-comprador.png",
  isPremiumExternal: true,
},



{
  id: 15,
  name: "Visão de Investimento Zanvexis",
  description: "Projete seu futuro financeiro! Simule investimentos com aportes mensais, visualize gráficos interativos de crescimento e calcule juros compostos ao longo de até 40 anos.",
  category: "Financeiro",
  icon: TrendingUp, // ou TrendingUp, PiggyBank
  rating: 4.8,
  users: "2.2k",
  duration: "4 min",
  difficulty: "Fácil" as const,
  tags: ["Investimentos", "Simulação", "Juros Compostos", "Planejamento", "Dashboard"],
  price: "Premium" as const,
  videoUrl: "/videos/VISAO-INVESTIMENTO.mp4",
  automationUrl: "https://projecao-investimento.vercel.app/", // ajuste URL real
  thumbnail: "/image/visao-investimento.png",
  isPremiumExternal: true,
},

{
  id: 16,
  name: "Zanvexis Data Wrangler",
  description: "Limpe e organize seus dados CSV com facilidade! Remova duplicatas, padronize textos, preencha valores vazios, localize e substitua dados com histórico completo de ações.",
  category: "Análise",
  icon: Database, // ou FileSpreadsheet, Filter
  rating: 4.9,
  users: "2.5k",
  duration: "6 min",
  difficulty: "Médio" as const,
  tags: ["Dados", "CSV", "Limpeza", "Análise", "Padronização"],
  price: "Premium" as const,
  videoUrl: "/videos/DATA-WRANGLER.mp4",
  automationUrl: "https://limpador-dados.vercel.app/", // ajuste URL real
  thumbnail: "/image/data-wrangler.png",
  isPremiumExternal: true,
},

{
  id: 17,
  name: "Gerador de Dados Simulados Zanvexis",
  description: "Crie conjuntos de dados sintéticos personalizados com IA! Defina esquemas, configure tipos de dados, visualize resultados e exporte em CSV ou JSON com sugestões inteligentes.",
  category: "Análise",
  icon: Database, // ou Database, Layers
  rating: 4.8,
  users: "2.0k",
  duration: "7 min",
  difficulty: "Médio" as const,
  tags: ["Dados", "IA", "Mock Data", "CSV", "JSON", "Geração"],
  price: "Premium" as const,
  videoUrl: "/videos/GERADOR-DADOS.mp4",
  automationUrl: "https://gerador-de-dados-sinteticos.vercel.app/", // ajuste URL real
  thumbnail: "/image/gerador-dados-simulados.png",
  isPremiumExternal: true,
},

{
  id: 18,
  name: "Zanvexis Chart Builder",
  description: "Transforme dados em gráficos visuais em segundos! Faça upload de CSV via drag-and-drop, selecione colunas, escolha entre gráficos de barra, linha ou pizza e visualize instantaneamente.",
  category: "Análise",
  icon: BarChart3, // ou PieChart, LineChart
  rating: 4.9,
  users: "3.2k",
  duration: "5 min",
  difficulty: "Fácil" as const,
  tags: ["Gráficos", "Visualização", "CSV", "Dashboard", "Análise"],
  price: "Premium" as const,
  videoUrl: "/videos/CHART-BUILDER.mp4",
  automationUrl: "https://graficos-altomaticos.vercel.app/", // ajuste URL real
  thumbnail: "/image/chart-builder.png",
  isPremiumExternal: true,
},

{
  id: 19,
  name: "Visualizador de Correlação",
  description: "Descubra relações entre variáveis! Faça upload de CSV, selecione duas colunas, calcule coeficientes de correlação e visualize gráficos de dispersão com interpretação automática.",
  category: "Análise",
  icon: BarChart3, // ou TrendingUp, ScatterChart
  rating: 4.8,
  users: "1.7k",
  duration: "5 min",
  difficulty: "Médio" as const,
  tags: ["Correlação", "Estatística", "CSV", "Gráfico", "Análise"],
  price: "Premium" as const,
  videoUrl: "/videos/CORRELACAO.mp4",
  automationUrl: "https://correlacao-colulas.vercel.app/", // ajuste URL real
  thumbnail: "/image/visualizador-correlacao.png",
  isPremiumExternal: true,
},

{
  id: 20,
  name: "Segmentador de Dados Zanvexis",
  description: "Agrupe e analise dados com IA! Faça upload via drag-and-drop, selecione colunas para agrupamento e cálculo (soma, média, contagem), visualize em gráficos e receba insights inteligentes.",
  category: "Análise",
  icon: BarChart3, // ou Filter, BarChart2
  rating: 4.9,
  users: "2.4k",
  duration: "6 min",
  difficulty: "Médio" as const,
  tags: ["IA", "Segmentação", "Análise", "Agrupamento", "Dashboard"],
  price: "Premium" as const,
  videoUrl: "/videos/SEGMENTADOR-DADOS.mp4",
  automationUrl: "https://segmentador-dados.vercel.app/", // ajuste URL real
  thumbnail: "/image/segmentador-dados.png",
  isPremiumExternal: true,
},

{
  id: 21,
  name: "Analisador de Regressão",
  description: "Análise estatística avançada em segundos! Faça upload de CSV, calcule regressão linear, visualize gráficos de dispersão com linha de regressão, preveja valores e interprete R² automaticamente.",
  category: "Análise",
  icon: TrendingUp, // ou LineChart, Activity
  rating: 4.8,
  users: "1.6k",
  duration: "7 min",
  difficulty: "Avançado" as const,
  tags: ["Regressão", "Estatística", "Previsão", "R²", "Análise"],
  price: "Premium" as const,
  videoUrl: "/videos/ANALISADOR-REGRESSAO.mp4",
  automationUrl: "https://analisador-regrass-o.vercel.app/", // ajuste URL real
  thumbnail: "/image/analisador-regressao.png",
  isPremiumExternal: true,
},

{
  id: 22,
  name: "Analisador de Frequência de Palavras Zanvexis",
  description: "Analise textos em profundidade! Faça upload de arquivos, selecione colunas de texto, visualize nuvens de palavras interativas e descubra os 20 termos mais frequentes com tabelas detalhadas.",
  category: "Análise",
  icon: FileText, // ou MessageSquare, Type
  rating: 4.7,
  users: "2.1k",
  duration: "5 min",
  difficulty: "Fácil" as const,
  tags: ["Texto", "Frequência", "Nuvem de Palavras", "Análise", "Linguagem"],
  price: "Premium" as const,
  videoUrl: "/videos/ANALISADOR-PALAVRAS.mp4",
  automationUrl: "https://analisador-frequ-ncias.vercel.app/", // ajuste URL real
  thumbnail: "/image/analisador-frequencia-palavras.png",
  isPremiumExternal: true,
},

{
  id: 23,
  name: "Zanvexis CSV Diff",
  description: "Compare arquivos CSV com precisão! Faça upload de dois arquivos via drag-and-drop, selecione coluna-chave e visualize diferenças, linhas modificadas, adicionadas e removidas em tabelas detalhadas.",
  category: "Análise",
  icon: FileText, // ou FileCheck, FileDiff
  rating: 4.8,
  users: "1.9k",
  duration: "6 min",
  difficulty: "Médio" as const,
  tags: ["CSV", "Comparação", "Diff", "Análise", "Auditoria"],
  price: "Premium" as const,
  videoUrl: "/videos/CSV-DIFF.mp4",
  automationUrl: "https://comparador-arquivos.vercel.app/", // ajuste URL real
  thumbnail: "/image/csv-diff.png",
  isPremiumExternal: true,
},

{
  id: 24,
  name: "Painel de Controle Automotivo Zanvexis",
  description: "Crie dashboards automáticos em segundos! Faça upload de CSV e gere painéis completos com KPIs, gráficos inteligentes e visualizações personalizadas. Baixe o resultado pronto para usar.",
  category: "Análise",
  icon: FileText, // ou LayoutDashboard, Grid
  rating: 4.9,
  users: "3.5k",
  duration: "5 min",
  difficulty: "Fácil" as const,
  tags: ["Dashboard", "KPI", "Automação", "CSV", "Visualização"],
  price: "Premium" as const,
  videoUrl: "/videos/AUTO-DASHBOARD.mp4",
  automationUrl: "https://criador-de-dashbord.vercel.app/", // ajuste URL real
  thumbnail: "/image/painel-controle-automatico.png",
  isPremiumExternal: true,
},

{
  id: 25,
  name: "Zanvexis Checklist",
  description: "Crie e gerencie listas de verificação de expedição com facilidade! Adicione, edite, marque como concluído, exporte em CSV/PDF e personalize suas checklist de acordo com sua rotina.",
  category: "Produtividade",
  icon: FileText, // ou ListChecks, Clipboard
  rating: 4.9,
  users: "2.6k",
  duration: "4 min",
  difficulty: "Fácil" as const,
  tags: ["Checklist", "Expedição", "Organização", "CSV", "PDF"],
  price: "Premium" as const,
  videoUrl: "/videos/CHECKLIST.mp4",
  automationUrl: "https://log-stica-checklist-de-expedi-o.vercel.app/", // ajuste URL real
  thumbnail: "/image/zanvexis-checklist.png",
  isPremiumExternal: true,
},

{
  id: 26,
  name: "Controle de Estoque Local",
  description: "Gerencie seu inventário com facilidade! Controle produtos, quantidades, valores e movimentações em tempo real com painel intuitivo e armazenamento local seguro.",
  category: "Gestão",
  icon: FileText, // ou Boxes, Warehouse
  rating: 4.8,
  users: "3.0k",
  duration: "5 min",
  difficulty: "Fácil" as const,
  tags: ["Estoque", "Inventário", "Gestão", "Logística", "Controle"],
  price: "Premium" as const,
  videoUrl: "/videos/ESTOQUE-LOCAL.mp4",
  automationUrl: "https://estoque-local.vercel.app/", // ajuste URL real
  thumbnail: "/image/controle-estoque-local.png",
  isPremiumExternal: true,
},

{
  id: 27,
  name: "Gerador de Holerite Digital",
  description: "Crie e personalize holerites profissionais em segundos! Insira dados, gere comprovantes seguros e faça o download direto do navegador, com total praticidade.",
  category: "RH",
  icon: FileText, // ou Receipt, ClipboardCheck
  rating: 4.9,
  users: "3.3k",
  duration: "4 min",
  difficulty: "Fácil" as const,
  tags: ["Holerite", "RH", "Comprovante", "Digital", "Segurança"],
  price: "Premium" as const,
  videoUrl: "/videos/HOLERITE-DIGITAL.mp4",
  automationUrl: "https://gerador-de-holerite-digital.vercel.app/", // ajuste URL real
  thumbnail: "/image/gerador-holerite-digital.png",
  isPremiumExternal: true,
},

{
  id: 28,
  name: "Zanvexis Ponto Online",
  description: "Registre pontos dos colaboradores de forma digital! Cadastre nome, matrícula, departamento e assinatura opcional. Gere históricos automáticos com praticidade e segurança.",
  category: "RH",
  icon: TrendingUp, // ou Fingerprint, CalendarCheck
  rating: 4.8,
  users: "2.4k",
  duration: "3 min",
  difficulty: "Fácil" as const,
  tags: ["Ponto", "RH", "Registro", "Digital", "Histórico"],
  price: "Premium" as const,
  videoUrl: "/videos/PONTO-ONLINE.mp4",
  automationUrl: "https://registro-ponto-mu.vercel.app/", // ajuste URL real
  thumbnail: "/image/ponto-online.png",
  isPremiumExternal: true,
},

{
  id: 29,
  name: "Zanvexis Calculadora",
  description: "Calcule férias, horas extras e gere relatórios rapidamente! Obtenha estimativas precisas de valores proporcionais, extras e exporte resultados de forma simples e intuitiva.",
  category: "RH",
  icon: Calculator, // ou FileText, ReportChart
  rating: 4.8,
  users: "3.1k",
  duration: "4 min",
  difficulty: "Fácil" as const,
  tags: ["RH", "Férias", "Horas Extras", "Cálculo", "Relatório"],
  price: "Premium" as const,
  videoUrl: "/videos/CALCULADORA.mp4",
  automationUrl: "https://calcular-f-rias-clt.vercel.app/", // ajuste URL real
  thumbnail: "/image/zanvexis-calculadora.png",
  isPremiumExternal: true,
},

{
  id: 30,
  name: "Zanvexis Gestor de OS",
  description: "Gerencie ordens de serviço com agilidade! Crie, filtre, acompanhe status em tempo real e gere relatórios em PDF/CSV. Armazenamento seguro e gestão completa no navegador.",
  category: "Gestão",
  icon: TrendingUp, // ou ClipboardList, ListChecks
  rating: 4.9,
  users: "2.7k",
  duration: "5 min",
  difficulty: "Fácil" as const,
  tags: ["OS", "Ordem de Serviço", "Gestão", "Relatório", "Produtividade"],
  price: "Premium" as const,
  videoUrl: "/videos/GESTOR-OS.mp4",
  automationUrl: "https://gestor-de-ordens-de-servi-o.vercel.app/", // ajuste URL real
  thumbnail: "/image/gestor-os.png",
  isPremiumExternal: true,
},

{
  id: 31,
  name: "Zanvexis Cronômetro de Produção",
  description: "Meça e acompanhe os tempos da produção! Inicie cronômetros por categoria (Usinagem, Montagem, Acabamento, Inspeção), registre históricos e visualize tudo em um painel dedicado.",
  category: "Gestão",
  icon: TrendingUp, // ou Clock, Stopwatch
  rating: 4.8,
  users: "2.2k",
  duration: "3 min",
  difficulty: "Fácil" as const,
  tags: ["Produção", "Tempo", "Cronômetro", "Histórico", "Gestão"],
  price: "Premium" as const,
  videoUrl: "/videos/CRONOMETRO-PRODUCAO.mp4",
  automationUrl: "https://cron-metro-de-produ-o.vercel.app/", // ajuste URL real
  thumbnail: "/image/cronometro-producao.png",
  isPremiumExternal: true,
},

{
  id: 32,
  name: "Relatório Diário de Produção Zanvexis",
  description: "Registre e acompanhe a produção diária em segundos! Calcule eficiência, armazene histórico e gere relatórios automáticos de maneira fácil e rápida para sua equipe.",
  category: "Gestão",
  icon: TrendingUp, // ou ClipboardList, FileText
  rating: 4.8,
  users: "2.9k",
  duration: "4 min",
  difficulty: "Fácil" as const,
  tags: ["Produção", "Relatório", "Eficiência", "Diário", "Gestão"],
  price: "Premium" as const,
  videoUrl: "/videos/RELATORIO-DIARIO.mp4",
  automationUrl: "https://relat-rio-di-rio-de-produ-o.vercel.app/", // ajuste URL real
  thumbnail: "/image/relatorio-diario-producao.png",
  isPremiumExternal: true,
},

{
  id: 33,
  name: "Zanvexis Calculadora de Materiais e Medidas",
  description: "Calcule área, volume, converta unidades e estime materiais com precisão! Ferramentas para engenharia: metros, kg, litros, concreto, aço e madeira, tudo num painel prático com histórico de cálculos.",
  category: "Engenharia",
  icon: TrendingUp, // ou Calculator, Package
  rating: 4.9,
  users: "2.5k",
  duration: "5 min",
  difficulty: "Fácil" as const,
  tags: ["Engenharia", "Materiais", "Área", "Volume", "Conversão", "Cálculo"],
  price: "Premium" as const,
  videoUrl: "/videos/CALCULADORA-MATERIAIS.mp4",
  automationUrl: "https://calculadorade-materiais.vercel.app/", // ajuste URL real
  thumbnail: "/image/calculadora-materiais.png",
  isPremiumExternal: true,
},

{
  id: 34,
  name: "Gerenciador de Especificações Técnicas Zanvexis",
  description: "Organize e acesse toda sua documentação técnica facilmente! Faça upload, categorize especs por materiais, equipamentos, normas e procedimentos, e filtre por categorias no painel intuitivo.",
  category: "Engenharia",
  icon: TrendingUp, // ou Layers, ClipboardText
  rating: 4.7,
  users: "1.8k",
  duration: "4 min",
  difficulty: "Fácil" as const,
  tags: ["Especificações", "Documentação", "Engenharia", "Normas", "Procedimentos"],
  price: "Premium" as const,
  videoUrl: "/videos/GERENCIADOR-ESPECS.mp4",
  automationUrl: "https://gerenciadorde-arquivos-t-cnicas.vercel.app/", // ajuste URL real
  thumbnail: "/image/gerenciador-especificacoes.png",
  isPremiumExternal: true,
},

{
  id: 35,
  name: "Agenda Compartilhada de Zanvexis",
  description: "Gerencie tarefas em equipe com uma agenda compartilhada! Crie, filtre por status e prioridade, importe/exporte em JSON, CSV e PDF, e compartilhe tarefas facilmente em um painel colaborativo.",
  category: "Produtividade",
  icon: TrendingUp, // ou Users, ListTodo
  rating: 4.9,
  users: "3.8k",
  duration: "5 min",
  difficulty: "Fácil" as const,
  tags: ["Agenda", "Tarefas", "Compartilhada", "Equipe", "Produtividade"],
  price: "Premium" as const,
  videoUrl: "/videos/AGENDA-COMPARTILHADA.mp4",
  automationUrl: "https://agenda-compartilhada.vercel.app/", // ajuste URL real
  thumbnail: "/image/agenda-compartilhada.png",
  isPremiumExternal: true,
},


{
  id: 36,
  name: "IA Hub Zanvexis",
  description: "Organize todas as suas ferramentas de IA em um só lugar! Categorize por tipo (código, texto, imagem), adicione URLs e descrições personalizadas para acessar rapidamente.",
  category: "Produtividade",
  icon: TrendingUp, // ou Sparkles, Zap, Cpu
  rating: 4.9,
  users: "2.1k",
  duration: "3 min",
  difficulty: "Fácil" as const,
  tags: ["IA", "Organização", "Produtividade", "Ferramentas", "Hub"],
  price: "Premium" as const,
  videoUrl: "/videos/IA-HUB.mp4",
  automationUrl: "https://ia-hub-zanvexis.vercel.app/", // ajuste para URL hospedada real
  thumbnail: "/image/ia-hub-zanvexis.png",
  isPremiumExternal: true,
},
  {
    id: 37,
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
    id: 38,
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
     
    ]
  }, 

   {
    id: 39,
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
      
    ]
  },


 

] as const

export const automations: Automation[] = (automationsRaw as unknown as Omit<Automation, 'categoryId'>[]).map(a => ({
  ...a,
  categoryId: slugify(a.category),
}))