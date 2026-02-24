'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Permanent_Marker, Patrick_Hand, JetBrains_Mono } from "next/font/google"
import ZanvexisChatbot from '@/app/components/Chatbot'
import FibonacciLoader from '@/app/components/FibonacciLoader'
import { 
  ArrowRight, 
  Play, 
  CheckCircle, 
  TrendingUp, 
  Send, 
  MessageSquare, 
  X,
  Zap,
  BookOpen
} from 'lucide-react'

// Fontes para o estilo "Smiling Friends / Brutalist"
const titleFont = Permanent_Marker({ weight: "400", subsets: ["latin"] });
const handFont = Patrick_Hand({ weight: "400", subsets: ["latin"] });
const codeFont = JetBrains_Mono({ weight: "400", subsets: ["latin"] });

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [suggestion, setSuggestion] = useState('')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')
  const [activeVideoModal, setActiveVideoModal] = useState<string | null>(null)


  const [bgIndex, setBgIndex] = useState(0);
  const heroImages = [
    '/image/hero1.png', 
    '/image/hero2.png', 
    '/image/hero3.png', 
    '/image/hero4.png'
  ];

  // Efeito para trocar a imagem a cada 4 segundos
  useEffect(() => {
    if (isLoading) return; // Só começa depois da intro 3D
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setShowContent(true), 500); 
    }, 3500);
    return () => clearTimeout(timer);
  }, []);
  
  const videos = {
    demo: {
      id: '-Dnyvog2t-8',
      title: 'Demonstração Zanvexis',
      description: 'Veja como nossas automações podem revolucionar seu negócio em apenas alguns minutos.'
    },
    automations: {
      id: '5-5-BUdEN64', 
      title: 'Zanvexis em Ação',
      description: 'Demonstração completa em minutos mostrando o poder das nossas automações.'
    },
    store: {
      id: 'uSmOBB9hRvk', 
      title: 'Produtos Sob Medida',
      description: 'Veja algumas opções de softwares e soluções criadas do zero.'
    },
    token: {
      id: 'VIDEO_ID_TOKEN', 
      title: 'Token ZVX',
      description: 'Demonstração completa em alguns minutos mostrando o poder do nosso Token.'
    }
  }

  const stats = [
    { value: "30+", label: "Automações" },
    { value: "50+", label: "Empresas" },
    { value: "99.9%", label: "Uptime" },
    { value: "24/7", label: "Suporte" }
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
        body: JSON.stringify({ email, message: suggestion }),
      });
      if (response.ok) {
        setSubmitStatus('success');
        setSuggestion('');
        setEmail('');
        setTimeout(() => setSubmitStatus(''), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // Fundo preto com um grid sutil e agressivo
    <div className="min-h-screen relative bg-[#0a0a0a]" style={{
      backgroundImage: `linear-gradient(#222 1px, transparent 1px), linear-gradient(90deg, #222 1px, transparent 1px)`,
      backgroundSize: '40px 40px'
    }}>

      {/* LOADER */}
      <div className={`fixed inset-0 z-[100] transition-opacity duration-1000 ease-in-out ${isLoading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        { (!showContent) && <FibonacciLoader /> }
      </div>

      <div className={`transition-opacity duration-1000 delay-500 ${isLoading ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>

        {/* --- HERO SECTION NEO-BRUTALISTA --- */}
       {/* --- HERO SECTION NEO-BRUTALISTA COM SLIDER --- */}
        <section className="relative min-h-screen pt-32 pb-20 overflow-hidden border-b-8 border-black flex items-center">
          
          {/* SLIDER DE IMAGENS DE FUNDO */}
          <div className="absolute inset-0 z-0 bg-black">
            <AnimatePresence>
              <motion.img
                key={bgIndex}
                src={heroImages[bgIndex]}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 w-full h-full object-cover"
                alt="Zanvexis Story"
              />
            </AnimatePresence>
            {/* Overlay Escuro Bruto para dar leitura no texto */}
            <div className="absolute inset-0 bg-black/60 z-10"></div>
            <div className="absolute inset-0 bg-[url('/scanlines.png')] opacity-20 pointer-events-none z-10"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
            {/* flex-col no mobile, row no desktop. gap menor no mobile */}
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              
              {/* Texto Principal - Ajustado para não quebrar no celular */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 space-y-6 sm:space-y-8 w-full text-center lg:text-left mt-8 lg:mt-0"
              >
                <div className="inline-block bg-cyan-400 border-4 border-black px-3 py-1 sm:px-4 sm:py-2 transform -rotate-2 shadow-[4px_4px_0px_#000]">
                  <span className={`text-black font-black text-sm sm:text-xl ${codeFont.className}`}>// O FUTURO É AGORA</span>
                </div>
                
                {/* Fonte menor no mobile para caber na tela */}
                <h1 className={`text-5xl sm:text-6xl lg:text-8xl text-white leading-[1.1] ${titleFont.className}`}>
                  A REVOLUÇÃO DAS <br/>
                  <span className="text-purple-500 drop-shadow-[4px_4px_0px_#000]">AUTOMAÇÕES</span> <br/>
                  COMEÇA AQUI.
                </h1>
                
                <p className={`text-lg sm:text-2xl text-white bg-black/70 p-4 border-l-8 border-cyan-400 ${handFont.className} mx-auto lg:mx-0 max-w-2xl`}>
                  Tecnologia bruta para empresas que não querem ficar para trás. 
                  Sistemas, IA e Web3 direto ao ponto.
                </p>

                {/* Botões Brutos - Quebram em linhas no mobile se necessário */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 pt-4 justify-center lg:justify-start">
                  <Link href="/automacoes" className={`px-6 sm:px-8 py-3 sm:py-4 bg-cyan-400 hover:bg-cyan-300 active:bg-cyan-500 text-black border-4 border-black shadow-[6px_6px_0px_#000] hover:translate-y-1 hover:shadow-[4px_4px_0px_#000] active:translate-y-2 active:shadow-none transition-all flex items-center justify-center gap-2 text-lg sm:text-xl ${titleFont.className} w-full sm:w-auto`}>
                    GRÁTIS <Zap size={24} className="fill-black" />
                  </Link>
                  <Link href="/automacoes-pro" className={`px-6 sm:px-8 py-3 sm:py-4 bg-purple-500 hover:bg-purple-400 active:bg-purple-600 text-white border-4 border-black shadow-[6px_6px_0px_#000] hover:translate-y-1 hover:shadow-[4px_4px_0px_#000] active:translate-y-2 active:shadow-none transition-all flex items-center justify-center gap-2 text-lg sm:text-xl ${titleFont.className} w-full sm:w-auto`}>
                    PREMIUM <TrendingUp size={24} />
                  </Link>
                </div>
              </motion.div>

              {/* TV com Vídeo Principal - Responsividade para não estourar a largura */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 relative w-full max-w-lg lg:max-w-2xl mx-auto"
              >
                <div className="bg-yellow-400 p-3 sm:p-6 border-4 sm:border-8 border-black rounded-xl sm:rounded-3xl shadow-[8px_8px_0px_#000] sm:shadow-[12px_12px_0px_#000] transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-red-500 text-white border-4 border-black rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center font-black text-sm sm:text-2xl rotate-12 shadow-[4px_4px_0px_#000] z-20">
                    REC
                  </div>
                  <div className="bg-black border-4 border-black rounded-lg overflow-hidden aspect-video relative">
                    {/* Botão transparente sobre o iframe caso queira bloquear clique e abrir só no modal, mas aqui roda inline */}
                    <iframe
                      width="100%" height="100%"
                      src="https://www.youtube.com/embed/QMAZvZNr29Q?autoplay=1&loop=1&mute=1&playlist=QMAZvZNr29Q"
                      title="Zanvexis TV"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      className="w-full h-full object-cover scale-105"
                    />
                  </div>
                  <div className="flex justify-between items-center mt-2 sm:mt-4 px-2">
                    <span className={`text-black text-xl sm:text-2xl ${titleFont.className}`}>ZANVEXIS TV</span>
                    <div className="flex gap-1 sm:gap-2">
                      <div className="w-3 h-3 sm:w-4 sm:h-4 bg-black rounded-full"></div>
                      <div className="w-3 h-3 sm:w-4 sm:h-4 bg-black rounded-full"></div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Status em Post-its - Grid ajustado para 2 colunas no celular */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16 sm:mt-20">
              {stats.map((stat, i) => (
                <div key={i} className={`bg-[#fff6c7] p-4 sm:p-6 border-4 border-black shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] flex flex-col items-center justify-center transform ${i % 2 === 0 ? 'rotate-2' : '-rotate-2'} relative`}>
                  <div className="absolute -top-2 sm:-top-3 left-1/2 -translate-x-1/2 w-8 sm:w-12 h-4 sm:h-6 bg-gray-300 border-2 border-black opacity-80" style={{ clipPath: 'polygon(0 0, 100% 5%, 95% 100%, 5% 95%)' }}></div>
                  <span className={`text-3xl sm:text-5xl text-purple-600 ${titleFont.className}`}>{stat.value}</span>
                  <span className={`text-sm sm:text-xl text-black font-bold text-center ${handFont.className}`}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* --- SESSÕES DE CONTEÚDO (Banners Grandes) --- */}
        <section className="py-20 border-b-8 border-black bg-pink-500 overflow-hidden relative">
          <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              {/* O Botão de imagem PNG com recorte grotesco */}
              <button onClick={() => setActiveVideoModal('automations')} className="relative block w-full aspect-video border-8 border-black rounded-2xl bg-black overflow-hidden group shadow-[12px_12px_0px_#000] transform -rotate-2 hover:-rotate-1 transition-all">
                <img src="/image/imageAut.png" alt="Zanvexis Demo" className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-yellow-400 border-4 border-black p-4 rounded-full group-hover:scale-125 transition-transform duration-300">
                    <Play size={40} className="fill-black text-black" />
                  </div>
                </div>
              </button>
            </div>
            <div className="flex-1 space-y-6">
              <h2 className={`text-5xl lg:text-7xl text-white ${titleFont.className} drop-shadow-[4px_4px_0px_#000]`}>
                POR QUE A <span className="text-yellow-400">ZANVEXIS?</span>
              </h2>
              <ul className={`text-2xl text-black space-y-4 ${handFont.className}`}>
                <li className="flex items-center gap-3"><div className="w-6 h-6 bg-black border-2 border-white rotate-45"></div> Automações grátis para começar hoje.</li>
                <li className="flex items-center gap-3"><div className="w-6 h-6 bg-black border-2 border-white rotate-45"></div> Assinou Premium? Ganha 1 automação 100% sua por mês.</li>
                <li className="flex items-center gap-3"><div className="w-6 h-6 bg-black border-2 border-white rotate-45"></div> Vídeos explicativos. Sem manuais chatos.</li>
                <li className="flex items-center gap-3"><div className="w-6 h-6 bg-black border-2 border-white rotate-45"></div> Interface que a sua avó consegue usar.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* --- PROJETOS SOB MEDIDA --- */}
        <section className="py-20 border-b-8 border-black bg-cyan-400 relative">
          <div className="container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h2 className={`text-5xl lg:text-7xl text-black ${titleFont.className} drop-shadow-[4px_4px_0px_#fff]`}>
                PROJETOS <span className="text-purple-600">SOB MEDIDA</span>
              </h2>
              <div className={`bg-white border-4 border-black p-6 shadow-[8px_8px_0px_#000] text-xl text-black ${handFont.className}`}>
                Sistemas SaaS, Bots de alta frequência para WhatsApp, Contratos Inteligentes Web3 (Blockchain). Se você consegue imaginar, nós codamos do zero.
              </div>
              <Link href="/personalizadas" className={`inline-block px-8 py-4 bg-black text-white border-4 border-black shadow-[6px_6px_0px_#fff] hover:translate-y-1 active:translate-y-2 active:shadow-none transition-all text-2xl ${titleFont.className}`}>
                FAÇA SEU PEDIDO
              </Link>
            </div>
            <div className="flex-1">
              <button onClick={() => setActiveVideoModal('store')} className="w-full relative border-8 border-black bg-white rounded-3xl shadow-[12px_12px_0px_#000] overflow-hidden group transform rotate-3">
                 <img src="/image/persolnalizada.png" alt="Personalizadas" className="w-full aspect-video object-cover" />
                 <div className="absolute top-4 left-4 bg-red-500 text-white font-black border-4 border-black px-4 py-2 transform -rotate-12 text-xl">PLAY</div>
              </button>
            </div>
          </div>
        </section>

        {/* --- BLOG SECTION (Hacker/Chaos) --- */}
        <section className="py-24 border-b-8 border-black relative overflow-hidden">
          {/* Fundo de Imagem Brutal */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/image/blog-bg.png" 
              alt="Zanvexis Blog" 
              className="w-full h-full object-cover" 
            />
            {/* Filtro roxo escuro para dar um clima cyberpunk e leitura ao texto */}
            <div className="absolute inset-0 bg-purple-900/60 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
            {/* Título Brutalista */}
            <div className="bg-yellow-400 border-4 sm:border-8 border-black p-4 sm:p-6 shadow-[8px_8px_0px_#000] transform -rotate-2 mb-8">
              <h2 className={`text-5xl sm:text-7xl text-black ${titleFont.className}`}>
                CONHECIMENTO É <span className="text-white drop-shadow-[4px_4px_0px_#000]">PODER</span>
              </h2>
            </div>
            
            {/* Descrição */}
            <p className={`text-2xl sm:text-3xl text-white max-w-3xl mb-12 bg-black/60 p-4 border-l-8 border-cyan-400 ${handFont.className}`}>
              Artigos brutos sobre automação, IA, Web3 e os bastidores do código. 
              Leia se tiver coragem de sair da Matrix.
            </p>

            {/* Botão Gigante */}
            <Link 
              href="/blog" 
              className={`inline-flex items-center gap-4 px-8 sm:px-12 py-4 sm:py-6 bg-cyan-400 hover:bg-cyan-300 active:bg-cyan-500 text-black border-4 sm:border-8 border-black shadow-[10px_10px_0px_#000] hover:translate-y-1 hover:shadow-[6px_6px_0px_#000] active:translate-y-3 active:shadow-none transition-all text-2xl sm:text-4xl ${titleFont.className} transform rotate-1`}
            >
              <BookOpen size={40} className="stroke-[3]" />
              ACESSAR O BLOG
            </Link>
          </div>
        </section>

        {/* --- SUGESTÕES BOX (FORM) --- */}
        <section className="py-20 bg-[#111] border-b-8 border-black relative">
          <div className="container mx-auto px-4 max-w-4xl">
             <div className="bg-green-400 border-8 border-black p-8 sm:p-12 shadow-[16px_16px_0px_#000] relative">
                {/* Detalhe estético de fita isolante */}
                <div className="absolute -top-4 -right-4 w-24 h-8 bg-gray-800 border-2 border-black rotate-45"></div>
                <div className="absolute -bottom-4 -left-4 w-24 h-8 bg-gray-800 border-2 border-black rotate-45"></div>

                <h2 className={`text-5xl sm:text-6xl text-black text-center mb-8 ${titleFont.className}`}>
                  MANDA A SUA <span className="text-white drop-shadow-[2px_2px_0px_#000]">IDEIA</span> AÍ!
                </h2>
                <p className={`text-2xl text-black text-center mb-8 ${handFont.className}`}>
                  O que você quer ver no Premium? Um bot de preço? Um app maluco? Escreve aí que a gente cria.
                </p>

                <form onSubmit={handleSuggestionSubmit} className="space-y-6">
                  <div>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Seu melhor e-mail..."
                      className={`w-full px-6 py-4 bg-white border-4 border-black text-xl text-black placeholder-gray-500 shadow-[4px_4px_0px_#000] focus:outline-none focus:translate-y-1 focus:shadow-[2px_2px_0px_#000] transition-all ${handFont.className}`}
                    />
                  </div>
                  <div>
                    <textarea value={suggestion} onChange={(e) => setSuggestion(e.target.value)} required rows={4} placeholder="Conta a ideia bizarra..."
                      className={`w-full px-6 py-4 bg-white border-4 border-black text-xl text-black placeholder-gray-500 shadow-[4px_4px_0px_#000] focus:outline-none focus:translate-y-1 focus:shadow-[2px_2px_0px_#000] transition-all resize-none ${handFont.className}`}
                    />
                  </div>
                  
                  {submitStatus === 'success' && (
                    <div className={`p-4 bg-white border-4 border-black text-green-600 font-bold text-center text-xl shadow-[4px_4px_0px_#000] ${handFont.className}`}>
                      IDEIA RECEBIDA MESTRE! A GENTE VAI ANALISAR.
                    </div>
                  )}

                  <button type="submit" disabled={isSubmitting || !suggestion.trim() || !email.trim()}
                    className={`w-full py-4 bg-black text-white border-4 border-black shadow-[6px_6px_0px_#fff] text-3xl hover:bg-gray-800 active:translate-y-2 active:shadow-none disabled:opacity-50 transition-all ${titleFont.className}`}
                  >
                    {isSubmitting ? 'ENVIANDO...' : 'ENVIAR IDEIA!'}
                  </button>
                </form>
             </div>
          </div>
        </section>

        {/* MODAL DE VÍDEO NEO-BRUTALISTA */}
        <AnimatePresence>
          {activeVideoModal && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            >
              <motion.div 
                initial={{ scale: 0.8, rotate: 5 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.8, rotate: -5 }}
                className="relative w-full max-w-5xl bg-yellow-400 border-8 border-black p-4 shadow-[16px_16px_0px_#ea580c] rounded-2xl"
              >
                <button onClick={() => setActiveVideoModal(null)} className="absolute -top-6 -right-6 w-14 h-14 bg-red-500 border-4 border-black rounded-full flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-transform z-10 shadow-[4px_4px_0px_#000]">
                  <X size={30} strokeWidth={4} />
                </button>
                
                <div className="aspect-video w-full bg-black border-4 border-black rounded-lg overflow-hidden">
                  <iframe
                    width="100%" height="100%"
                    src={`https://www.youtube.com/embed/${videos[activeVideoModal as keyof typeof videos]?.id}?autoplay=1`}
                    title="Zanvexis Player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="mt-4 text-center">
                   <h3 className={`text-4xl text-black ${titleFont.className}`}>{videos[activeVideoModal as keyof typeof videos]?.title}</h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <ZanvexisChatbot />
      </div>
    </div>
  )
}