'use client'

import { useState } from "react";
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Permanent_Marker, Patrick_Hand, JetBrains_Mono } from "next/font/google"
import { 
  Zap, 
  Mail, 
  Phone, 
  MapPin, 
  Twitter, 
  Linkedin, 
  Instagram,
  ArrowUp,
  MessageCircle, 
  Youtube
} from 'lucide-react'

// Importando as fontes do estilo "Smiling Friends"
const titleFont = Permanent_Marker({ weight: "400", subsets: ["latin"] });
const handFont = Patrick_Hand({ weight: "400", subsets: ["latin"] });
const codeFont = JetBrains_Mono({ weight: "400", subsets: ["latin"] });

const socialLinks = [
  { href: 'https://wa.me/5511991952333', icon: MessageCircle, label: 'WhatsApp', color: 'bg-green-500' },
  { href: 'https://www.youtube.com/@zanvexis', icon: Youtube, label: 'YouTube', color: 'bg-red-500' },
  { href: 'https://twitter.com/zanvexis', icon: Twitter, label: 'Twitter', color: 'bg-blue-400' },
  { href: 'https://linkedin.com/company/zanvexis', icon: Linkedin, label: 'LinkedIn', color: 'bg-blue-600' },
  { href: 'https://instagram.com/zanvexis', icon: Instagram, label: 'Instagram', color: 'bg-pink-500' },
]

const footerLinks = {
  Plataforma: [
    { href: '/automacoes', label: 'Automações' },
    { href: '/planos', label: 'Planos' },
    { href: '/personalizadas', label: 'Personalizadas' },
    { href: '/dashboard', label: 'Dashboard' },
  ],
  Empresa: [
    { href: '/contato', label: 'Contato' },
    { href: '/documentacao', label: 'Documentação' },
    { href: '/blog', label: 'Blog' },
  ],
  Legal: [
    { href: '/privacidade', label: 'Privacidade' },
    { href: '/termos', label: 'Termos de Uso' },
    { href: '/cookies', label: 'Cookies' },
    { href: '/licencas', label: 'Licenças' },
  ],
}

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const resp = await fetch("https://formspree.io/f/xblpnnnz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(resp.ok ? "success" : "error");
      if (resp.ok) setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className="relative border-t-8 border-black overflow-hidden pt-16 pb-8">
      
      {/* 2. A IMAGEM DE FUNDO COM OVERLAY */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/image/footer-bg.png" 
          alt="Zanvexis Underground" 
          className="w-full h-full object-cover" 
        />
        {/* Camada preta com 85% de opacidade para não matar a leitura dos textos */}
        <div className="absolute inset-0 bg-black/85"></div> 
        {/* Scanlines opcionais para dar aquele ar de monitor velho */}
        <div className="absolute inset-0 bg-[url('/scanlines.png')] opacity-20 pointer-events-none"></div>
      </div>

      {/* 3. O z-10 aqui garante que as caixas amarelas, verdes e os textos fiquem POR CIMA da imagem */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          
          {/* --- BRANDING (Cartão Amarelo Bruto) --- */}
          <div className="lg:col-span-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="bg-yellow-400 p-6 border-4 sm:border-8 border-black shadow-[8px_8px_0px_#000] transform -rotate-1 relative"
            >
              {/* Detalhe de fita */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-gray-200 border-2 border-black opacity-90" style={{ clipPath: 'polygon(0 0, 100% 5%, 95% 100%, 5% 95%)' }}></div>

              <Link href="/" className="flex items-center space-x-3 mb-6 group w-fit">
                <div className="bg-white border-4 border-black p-2 rounded-full shadow-[4px_4px_0px_#000] group-hover:bg-cyan-400 transition-colors">
                  <Zap className="h-8 w-8 text-black fill-black" />
                </div>
                <span className={`text-4xl text-black ${titleFont.className}`}>ZANVEXIS</span>
              </Link>

              <p className={`text-xl text-black font-bold mb-6 ${handFont.className}`}>
                Revolucionando o futuro com automações de elite. O fim do trabalho manual chegou.
              </p>

              <div className={`space-y-4 text-black text-lg font-bold ${codeFont.className}`}>
                <div className="flex items-center space-x-3 hover:text-purple-700 transition-colors">
                  <div className="bg-white border-2 border-black p-1"><Mail size={18}/></div>
                  <a href="mailto:zanvexistech@gmail.com">zanvexistech@gmail.com</a>
                </div>
                <div className="flex items-center space-x-3 hover:text-green-700 transition-colors">
                  <div className="bg-white border-2 border-black p-1"><Phone size={18}/></div>
                  <a href="tel:+5511991952333">+55 (11) 99195-2333</a>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-white border-2 border-black p-1"><MapPin size={18}/></div>
                  <span>São Paulo, Brazil</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* --- LINKS SECTION --- */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4">
            {Object.entries(footerLinks).map(([category, links], index) => (
              <motion.div key={category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <h3 className={`text-2xl text-cyan-400 mb-4 bg-black inline-block px-2 border-2 border-cyan-400 ${titleFont.className}`}>
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={`text-gray-300 text-lg hover:text-yellow-400 hover:underline decoration-4 transition-all ${handFont.className}`}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* --- NEWSLETTER (Cartão Verde Neo-Brutalista) --- */}
          <div className="lg:col-span-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="bg-green-400 p-6 sm:p-8 border-4 sm:border-8 border-black shadow-[8px_8px_0px_#000] transform rotate-1"
            >
              <h3 className={`text-3xl text-black mb-2 ${titleFont.className}`}>NÃO FIQUE PARA TRÁS</h3>
              <p className={`text-xl text-black font-bold mb-6 ${handFont.className}`}>
                Receba as automações mais bizarras e eficientes direto na sua caixa de entrada.
              </p>

              <form onSubmit={handleSubscribe} className="flex flex-col space-y-4">
                <input
                  type="email"
                  placeholder="Seu melhor email..."
                  className={`w-full px-4 py-3 bg-white border-4 border-black text-black text-xl shadow-[4px_4px_0px_#000] focus:outline-none focus:translate-y-1 focus:shadow-[2px_2px_0px_#000] transition-all ${handFont.className}`}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <button 
                  disabled={status === "loading"}
                  className={`w-full py-3 bg-black text-white border-4 border-black shadow-[4px_4px_0px_#fff] text-2xl hover:bg-gray-800 active:translate-y-1 active:shadow-[2px_2px_0px_#fff] transition-all disabled:opacity-50 ${titleFont.className}`}
                >
                  {status === "loading" ? "ENVIANDO..." : "INSCREVER AGORA"}
                </button>
              </form>
              
              {status === "success" && <p className={`mt-4 text-black bg-white border-2 border-black p-2 font-bold text-center ${handFont.className}`}>Boa! Você tá dentro. 💥</p>}
              {status === "error" && <p className={`mt-4 text-white bg-red-600 border-2 border-black p-2 font-bold text-center ${handFont.className}`}>Deu erro. Tenta de novo.</p>}
            </motion.div>
          </div>

        </div>

        {/* --- BOTTOM SECTION (Socials & Copy) --- */}
        <div className="pt-8 border-t-8 border-black flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className={`text-white text-xl bg-black px-4 py-2 border-4 border-black shadow-[4px_4px_0px_#ea580c] ${handFont.className}`}>
            © 2026 Zanvexis. <span className="text-cyan-400 font-bold">Powered by Code & Chaos.</span>
          </div>

          <div className="flex items-center space-x-4 flex-wrap justify-center gap-y-4">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.href} href={social.href} target="_blank" rel="noopener noreferrer"
                  className={`p-3 ${social.color} border-4 border-black text-white shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-[2px_2px_0px_#000] active:translate-y-2 active:shadow-none transition-all`}
                  aria-label={social.label}
                >
                  <Icon className="h-6 w-6" />
                </a>
              )
            })}
          </div>

          <button
            onClick={scrollToTop}
            className={`p-3 bg-pink-500 border-4 border-black text-white shadow-[4px_4px_0px_#000] hover:bg-pink-400 hover:translate-y-1 hover:shadow-[2px_2px_0px_#000] active:translate-y-2 active:shadow-none transition-all flex items-center gap-2 ${titleFont.className}`}
            aria-label="Voltar ao topo"
          >
            TOPO <ArrowUp className="h-6 w-6 stroke-[3]" />
          </button>
          
        </div>
      </div>
    </footer>
  )
}

export default Footer;