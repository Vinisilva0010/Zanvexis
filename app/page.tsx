'use client'
import ZanvexisChatbot from '@/app/components/Chatbot'
import FibonacciLoader from '@/app/components/FibonacciLoader';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { motion } from 'framer-motion'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { 
  ArrowRight, 
  Zap, 
  Shield, 
  Rocket, 
  Brain, 
  Users, 
  Star,
  Play,
  CheckCircle,
  TrendingUp,
  Lightbulb,
  Send,
  MessageSquare,
  X
} from 'lucide-react'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [suggestion, setSuggestion] = useState('')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')
  const [activeVideoModal, setActiveVideoModal] = useState<string | null>(null)

  useEffect(() => {
    // Define o tempo que o efeito 3D fica na tela (3500ms = 3.5 segundos)
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Aguarda o fade-out terminar para mostrar o conteúdo real
      setTimeout(() => setShowContent(true), 500); 
    }, 3500);

    return () => clearTimeout(timer);
  }, []);
  

  // Configurações dos vídeos
  const videos = {
    demo: {
      id: '-Dnyvog2t-8',
      title: 'Demonstração Zanvexis',
      description: 'Veja como nossas automações podem revolucionar seu negócio em apenas alguns minutos.'
    },
    automations: {
      id: '5-5-BUdEN64', // Substitua pelo ID do seu vídeo
      title: 'Zanvexis em Ação',
      description: 'Demonstração completa em minutos mostrando o poder das nossas automações.'
    },
    store: {
      id: 'uSmOBB9hRvk', // Substitua pelo ID do seu vídeo
      title: ' Zanvexis',
      description: 'veja algumas opções '
    },
    token: {
      id: 'VIDEO_ID_TOKEN', // Substitua pelo ID do seu vídeo
      title: 'Token ZVX',
      description: 'Demonstração completa em alguns minutos mostrando o poder do nosso Token.'
    }
  }

  

  const stats = [
    { value: "10M+", label: "Automações Executadas" },
    { value: "50K+", label: "Empresas Ativas" },
    { value: "99.9%", label: "Uptime Garantido" },
    { value: "24/7", label: "Suporte Premium" }
  ]

  const handleSuggestionSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!suggestion.trim() || !email.trim()) return;

  setIsSubmitting(true);
  setSubmitStatus('');

  try {
    const response = await fetch('https://formspree.io/f/xblpnnnz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,      // O campo de e-mail vai assim
        message: suggestion // O campo de texto/ideia: tem que ser 'message'!
      }),
    });

    if (response.ok) {
      setSubmitStatus('success');
      setSuggestion('');
      setEmail('');
      setTimeout(() => {
        setSubmitStatus('');
      }, 5000);
    } else {
      setSubmitStatus('error');
    }
  } catch (error) {
    setSubmitStatus('error');
  } finally {
    setIsSubmitting(false);
  }
};

  {/*################################################################# */}

  return (
    // 1. MUDANÇA AQUI: Adicionei relative e bg-black na div principal
    <div className="min-h-screen relative bg-black">

      {/* 2. NOVO BLOCO: O Carregamento 3D */}
      <div className={`fixed inset-0 z-[100] transition-opacity duration-1000 ease-in-out ${isLoading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        { (!showContent) && <FibonacciLoader /> }
      </div>

      {/* 3. NOVO BLOCO: Abertura da div que esconde o site */}
      <div className={`transition-opacity duration-1000 delay-500 ${isLoading ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>

      {/* --- DAQUI PARA BAIXO É O SEU CÓDIGO ORIGINAL (NÃO MUDEI NADA) --- */}
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-blue/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-cyber font-bold leading-tight">
                <span className="block bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink bg-clip-text text-transparent">
                  A REVOLUÇÃO
                </span>
                <span className="block text-white mt-4">
                  DAS AUTOMAÇÕES
                </span>
                <span className="block bg-gradient-to-r from-cyber-green to-cyber-blue bg-clip-text text-transparent mt-4">
                  COMEÇA AQUI
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-tech">
                Transforme seu negócio com automações inteligentes de nível enterprise. 
                Tecnologia de ponta que coloca você anos à frente da concorrência.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-8 justify-center items-center" // Aumentado o gap
            >
              <Link href="/automacoes" className="cyber-button-glow text-lg px-10 py-4">
                <span className="flex items-center space-x-3">
                  <span>Explorar Soluções Gratis</span>
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
               <Link href="/automacoes-pro" className="cyber-button-glow text-lg px-10 py-4">
                <span className="flex items-center space-x-3">
                  <span>Explorar Soluções Premiu</span>
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
              
              {/* --- BOTÃO TIPO CARD COM IMAGEM --- */}
              <button
                onClick={() => setActiveVideoModal('demo')}
                className="relative border border-cyber-blue/40 rounded-lg text-white group transition-all duration-300 hover:border-cyber-blue/80 hover:shadow-xl hover:shadow-cyber-blue/20 overflow-hidden cursor-pointer"
              >
                {/* Imagem de Fundo */}
                <img 
                    src="/image/imageHome.png" // <-- SUBSTITUA PELO CAMINHO DA SUA IMAGEM
                    alt="Capa do vídeo de demonstração"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Overlay para legibilidade */}
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors duration-300"></div>

                {/* Conteúdo do Botão */}
                <div className="relative z-10 flex items-center space-x-4 px-5 py-4">
                    <div className="p-3 bg-cyber-blue/20 rounded-full group-hover:scale-110 group-hover:bg-cyber-blue/40 transition-all duration-300 backdrop-blur-sm">
                        <Play className="h-6 w-6 text-cyber-blue" />
                    </div>
                    <span className="font-tech font-medium text-lg">Ver Demonstração</span>
                </div>
              </button>
              {/* --- FIM DO BOTÃO TIPO CARD COM IMAGEM --- */}
              <Link 
  href="/blog"
  className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gray-900 border border-cyan-500/30 rounded-full overflow-hidden transition-all hover:border-cyan-400 hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.4)]"
>
  {/* Efeito de fundo ao passar o mouse */}
  <div className="absolute inset-0 bg-cyan-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
  
  <BookOpen className="w-5 h-5 text-cyan-400 group-hover:text-white transition-colors relative z-10" />
  <span className="font-bold text-white relative z-10">
    Acessar Blog & Insights
  </span>
</Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-16"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-2">
                  <div className="text-3xl lg:text-4xl font-cyber font-bold text-cyber-blue">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 font-tech">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 overflow-hidden">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-4xl mx-auto"
    >
      {/* TV-Style Frame */}
      <div className="relative">
        {/* TV Bezel/Frame */}
        <div className="bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink p-1 rounded-3xl shadow-2xl shadow-cyber-blue/50">
          {/* Inner Dark Frame */}
          <div className="bg-black rounded-2xl p-6 backdrop-blur-sm">
            {/* TV Screen */}
            <div className="relative w-full bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 rounded-xl overflow-hidden aspect-video border border-cyber-blue/30">
              {/* Video Container COM SOM */}
              <iframe
  width="100%"
  height="100%"
  src="https://www.youtube.com/embed/QMAZvZNr29Q?autoplay=1&loop=1&playlist=QMAZvZNr29Q"
  title="Meet Your Zanvexis Guide"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
  className="w-full h-full"
/>


              {/* Overlay Gradient opcional (para melhor legibilidade) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* TV Stand/Base (Opcional - cria efeito de TV real) */}
            <div className="flex justify-center mt-4 space-x-2">
              <div className="w-20 h-3 bg-gradient-to-r from-cyber-blue/50 to-cyber-purple/50 rounded-full" />
            </div>
          </div>
        </div>

        {/* Glow Effect */}
        <div className="absolute -inset-4 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink rounded-3xl opacity-0 blur-2xl animate-pulse-slow group-hover:opacity-20 transition-all duration-500 pointer-events-none" />
      </div>

      {/* Title and Description Below Video */}
      <div className="text-center mt-12 space-y-4">
        <h2 className="text-3xl lg:text-4xl font-cyber font-bold">
          <span className="block bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink bg-clip-text text-transparent">
            Conheça a Zanvexis
          </span>
        </h2>
        <p className="text-lg text-gray-300 font-tech max-w-2xl mx-auto">
          Descubra como nossas automações inteligentes podem transformar seu negócio em minutos.
        </p>
        <Link 
  href="/blog"
  className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gray-900 border border-cyan-900/50 rounded-full overflow-hidden transition-all hover:border-cyan-400 hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.4)]"
>
  {/* Efeito de fundo ao passar o mouse */}
  <div className="absolute inset-0 bg-cyan-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
  
  <BookOpen className="w-5 h-5 text-cyan-400 group-hover:text-white transition-colors relative z-50" />
  <span className="font-bold text-white relative z-50">
    Acessar Blog & Insights
  </span>
</Link>
      </div>
      
    </motion.div>
    
  </div>

  
</section>




      

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl lg:text-5xl font-cyber font-bold text-white">
                Por que escolher a <span className="text-cyber-purple">Zanvexis?</span>
              </h2>
              
              <div className="space-y-6">
                          {[
            "Automações e aplicativos gratuitos para começar sem custo",
            "Planos premium com dezenas de automações exclusivas e teste grátis de 7 dias",
            "Ao assinar, você recebe 1 automação personalizada por mês — mande sua ideia e a Zanvexis desenvolve para você",
            "Interface super intuitiva: qualquer automação pode ser usada facilmente, mesmo por iniciantes",
            "Cada automação conta com vídeo explicativo detalhado",
            "Setup personalizável para acessar rapidamente suas automações preferidas",
            "Suporte 24h para tirar dúvidas e te ajudar sempre que precisar"
          ].map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-4"
            >
            <CheckCircle className="h-6 w-6 text-cyber-green flex-shrink-0" />
            <span className="text-lg text-gray-300 font-tech">{benefit}</span>
          </motion.div>
        ))}

              </div>

              <Link href="/automacoes-pro" className="cyber-button inline-flex items-center space-x-3 text-lg px-8 py-4">
                <span>Explorar</span>
                <TrendingUp className="h-5 w-5" />
              </Link>
            </motion.div>

            {/* Video Demo Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative bg-dark-surface border border-cyber-blue/30 rounded-2xl p-8 space-y-6">
                {/* Video placeholder - ready for real video integration */}
                <button
                  onClick={() => setActiveVideoModal('automations')}
                  className="aspect-video bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 rounded-xl flex items-center justify-center group cursor-pointer w-full relative overflow-hidden"
                >
                  <img 
                    src="/image/imageAut.png" // <- SUBSTITUA pelo caminho da sua imagem
                    alt="Demo da Zanvexis - Automações em Ação"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  
                  {/* Overlay com botão de play (aparece quando hover) */}
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="p-6 bg-cyber-blue/30 backdrop-blur-sm rounded-full group-hover:bg-cyber-blue/50 transition-all duration-300 border border-cyber-blue/50">
                      <Play className="h-12 w-12 text-white drop-shadow-lg" />
                    </div>
                  </div>
                </button>
                
                <div className="text-center space-y-3">
                  <h3 className="text-2xl font-tech font-bold text-white">
                    Veja a Zanvexis em Ação
                  </h3>
                  <p className="text-gray-400">
                    Demonstração completa em minutos mostrando o poder das nossas automações.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
          
      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl lg:text-5xl font-cyber font-bold text-white">   Projetos sob medida para o <span className="text-cyber-purple">seu negócio</span> </h2>
              
              <div className="space-y-6">
              {[
                "Criação de sistemas SaaS personalizados para qualquer segmento de negócio (barbearia, academia, empresas e muito mais)",
                "Desenvolvimento de chatbots inteligentes para WhatsApp, Instagram, sites e sistemas de cobrança",
                "Implementação de soluções blockchain e desenvolvimento de contratos inteligentes sob medida",
                "Orçamentos personalizados para qualquer tipo de automação, software ou solução digital extra",
                "Equipe especializada capaz de entregar projetos sob medida de alta complexidade, do zero ao avançado",
                "Consultoria e suporte para projetos de inovação digital conforme a necessidade do cliente"
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-4"
                >
                  <CheckCircle className="h-6 w-6 text-cyber-green flex-shrink-0" />
                  <span className="text-lg text-gray-300 font-tech">{benefit}</span>
                </motion.div>
              ))}
            </div>


              <Link href="/personalizadas" className="cyber-button inline-flex items-center space-x-3 text-lg px-8 py-4">
                <span>faça seu pedido </span>
                <TrendingUp className="h-5 w-5" />
              </Link>
            </motion.div>

            {/* Video Demo Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative bg-dark-surface border border-cyber-blue/30 rounded-2xl p-8 space-y-6">
                {/* Video placeholder - ready for real video integration */}
                <button
                  onClick={() => setActiveVideoModal('store')}
                  className="aspect-video bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 rounded-xl flex items-center justify-center group cursor-pointer w-full relative overflow-hidden"
                >
                  <img 
                    src="/image/persolnalizada.png" // <- SUBSTITUA pelo caminho da sua imagem
                    alt="Demo da Zanvexis - personalizadas"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  
                  {/* Overlay com botão de play (aparece quando hover) */}
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="p-6 bg-cyber-blue/30 backdrop-blur-sm rounded-full group-hover:bg-cyber-blue/50 transition-all duration-300 border border-cyber-blue/50">
                      <Play className="h-12 w-12 text-white drop-shadow-lg" />
                    </div>
                  </div>
                </button>
                
                <div className="text-center space-y-3">
                  <h3 className="text-2xl font-tech font-bold text-white">
                    Veja algumas opções de produtos para seu negócio
                  </h3>
                  <p className="text-gray-400">
                    Conheça diversas opções de produtos para seu negócio.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

         {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl lg:text-5xl font-cyber font-bold text-white">
                Em breve <span className="text-cyber-purple">ZVX Token</span>

              </h2>
              
              <div className="space-y-6">
                {[
                  "Pagamentos instantâneos com desconto de até 50% em automações",
                  "Staking com até 15% APY para holders do ZVX",
                  "Governança DAO: seu voto, sua voz no ecossistema",
                  "Receba cashback e rewards automáticos em ZVX",
                  "Transparência total e proteção com smart contracts auditados"

                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4"
                  >
                    <CheckCircle className="h-6 w-6 text-cyber-green flex-shrink-0" />
                    <span className="text-lg text-gray-300 font-tech">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              <Link href="https://token-zvx.vercel.app/" className="cyber-button inline-flex items-center space-x-3 text-lg px-8 py-4">
                <span>Pagina do Token ZVX</span>
                <TrendingUp className="h-5 w-5" />
              </Link>
            </motion.div>

            {/* Video Demo Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative bg-dark-surface border border-cyber-blue/30 rounded-2xl p-8 space-y-6">
                {/* Video placeholder - ready for real video integration */}
                <button
                  onClick={() => setActiveVideoModal('token')}
                  className="aspect-video bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 rounded-xl flex items-center justify-center group cursor-pointer w-full relative overflow-hidden"
                >
                 <img 
                  src="/image/TokenZvx.png" // <- SUBSTITUA pelo caminho da sua imagem
                  alt="Demo da Zanvexis - Token ZVX"
                  className="w-full h-full object-cover rounded-xl"
      />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="p-6 bg-cyber-blue/30 backdrop-blur-sm rounded-full group-hover:bg-cyber-blue/50 transition-all duration-300 border border-cyber-blue/50">
                      <Play className="h-12 w-12 text-white drop-shadow-lg" />
                    </div>
                  </div>
                </button>
                
                <div className="text-center space-y-3">
                  <h3 className="text-2xl font-tech font-bold text-white">
                    Veja como funcionará nossa moeda
                  </h3>
                  <p className="text-gray-400">
                    Demonstração completa em alguns minutos mostrando o poder do nosso Token.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Suggestions Section - Substituindo Testimonials */}
      <section className="py-20 bg-dark-surface/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 bg-cyber-blue/20 rounded-xl">
                <Lightbulb className="h-8 w-8 text-cyber-blue" />
              </div>
            </div>
            <h2 className="text-4xl lg:text-5xl font-cyber font-bold text-white mb-6">
              Suas <span className="text-cyber-blue">Ideias</span> Importam
            </h2>
            <p className="text-xl text-gray-400 font-tech leading-relaxed">
              Ajude-nos a construir o futuro das automações! Compartilhe suas ideias para novas 
              automações e agentes que você gostaria de ver no plano premium.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <div className="cyber-card p-8">
              <form onSubmit={handleSuggestionSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-tech font-semibold text-cyber-blue mb-2">
                    Seu E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="seu@email.com"
                    className="w-full px-4 py-3 bg-dark-bg border border-cyber-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-cyber-blue focus:ring-2 focus:ring-cyber-blue/20 transition-all duration-300 font-tech"
                  />
                </div>

                <div>
                  <label htmlFor="suggestion" className="block text-sm font-tech font-semibold text-cyber-blue mb-2">
                    Sua Sugestão de Automação, Agente, App, Saas,  Etc... *
                  </label>
                  <textarea
                    id="suggestion"
                    value={suggestion}
                    onChange={(e) => setSuggestion(e.target.value)}
                    required
                    rows={6}
                    placeholder="Descreva sua ideia de automação ou agente que gostaria de ver no plano premium. Ex: Um agente que monitore preços de produtos automaticamente e envie alertas..."
                    className="w-full px-4 py-3 bg-dark-bg border border-cyber-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-cyber-blue focus:ring-2 focus:ring-cyber-blue/20 transition-all duration-300 font-tech resize-none"
                  />
                </div>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="flex items-center space-x-3 p-4 bg-cyber-green/20 border border-cyber-green/30 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-cyber-green flex-shrink-0" />
                    <span className="text-cyber-green font-tech">
                      Obrigado! Sua sugestão foi enviada com sucesso. Vamos analisá-la para futuras implementações!
                    </span>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="flex items-center space-x-3 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
                    <MessageSquare className="h-5 w-5 text-red-400 flex-shrink-0" />
                    <span className="text-red-400 font-tech">
                      Ops! Houve um erro ao enviar sua sugestão. Tente novamente.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || !suggestion.trim() || !email.trim()}
                  className="w-full cyber-button-glow text-lg px-8 py-4 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  <span className="flex items-center justify-center space-x-3">
                    <Send className={`h-5 w-5 transition-transform duration-300 ${isSubmitting ? 'animate-pulse' : 'group-hover:translate-x-1'}`} />
                    <span>{isSubmitting ? 'Enviando...' : 'Enviar Sugestão'}</span>
                  </span>
                </button>
              </form>

              {/* Info adicional */}
              <div className="mt-6 p-4 bg-dark-bg/50 rounded-lg border border-cyber-purple/20">
                <div className="flex items-start space-x-3">
                  <Brain className="h-5 w-5 text-cyber-purple flex-shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-sm font-tech font-semibold text-cyber-purple">
                      Como suas ideias nos ajudam:
                    </p>
                    <p className="text-sm text-gray-400 font-tech">
                      Suas sugestões guiam o desenvolvimento de novas funcionalidades premium. 
                      As ideias mais solicitadas têm prioridade em nosso roadmap de desenvolvimento!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10" />
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <h2 className="text-4xl lg:text-6xl font-cyber font-bold text-white">
              Pronto para <span className="text-cyber-blue">Revolucionar</span>?
            </h2>
            <p className="text-xl text-gray-300 font-tech leading-relaxed max-w-2xl mx-auto">
              Junte-se a milhares de empresas que já estão usando o futuro da automação. 
              Comece sua transformação hoje mesmo.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/sign-up" className="cyber-button-glow text-lg px-10 py-4">
                Começar Agora - Grátis
              </Link>
              <Link href="/contato" className="cyber-button text-lg px-10 py-4">
                Falar com Especialista
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal do Vídeo - Sistema Unificado */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl bg-dark-surface border border-cyber-blue/30 rounded-2xl overflow-hidden">
            {/* Botão Fechar */}
            <button
              onClick={() => setActiveVideoModal(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-dark-bg/80 hover:bg-cyber-blue/20 border border-cyber-blue/30 rounded-full text-white hover:text-cyber-blue transition-all duration-300"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Container do Vídeo */}
            <div className="aspect-video w-full">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${videos[activeVideoModal as keyof typeof videos]?.id}?autoplay=1`}
                title={videos[activeVideoModal as keyof typeof videos]?.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>

            {/* Informações do Vídeo */}
            <div className="p-6 bg-dark-bg/50">
              <h3 className="text-2xl font-cyber font-bold text-white mb-2">
                {videos[activeVideoModal as keyof typeof videos]?.title}
              </h3>
              <p className="text-gray-400 font-tech">
                {videos[activeVideoModal as keyof typeof videos]?.description}
              </p>
            </div>
          </div>

          {/* Fechar clicando fora do modal */}
          <div 
            className="absolute inset-0 -z-10" 
            onClick={() => setActiveVideoModal(null)}
          />
        </div>
      )}
        </div>
      <ZanvexisChatbot />
      
    </div>
  )
}