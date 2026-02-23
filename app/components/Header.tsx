'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap, ChevronDown } from 'lucide-react'
import { useUser, UserButton } from '@clerk/nextjs'
import { Permanent_Marker, Patrick_Hand, JetBrains_Mono } from "next/font/google"

// Fontes Neo-Brutalistas
const titleFont = Permanent_Marker({ weight: "400", subsets: ["latin"] });
const handFont = Patrick_Hand({ weight: "400", subsets: ["latin"] });
const codeFont = JetBrains_Mono({ weight: "400", subsets: ["latin"] });

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const pathname = usePathname()
  const { isSignedIn } = useUser()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const mainNavItems = [
    { href: '/', label: 'Home' },
    { href: '/automacoes', label: 'Automações' },
    { href: '/automacoes-pro', label: 'Premium' },
    { href: '/setup', label: 'Setup' },
    { href: '/planos', label: 'Planos' },
  ]

  const moreNavItems = [
    { href: '/personalizadas', label: 'Personalizadas' },
    { href: '/token', label: 'ZVX Token' },
    { href: '/contato', label: 'Contato' },
    { href: '', label: '', external: true },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-[150] transition-all duration-200 ${
        scrolled 
          // Quando rola a tela: Fundo amarelo retro, borda grossa e sombra dura
          ? 'bg-[#fff6c7] border-b-8 border-black shadow-[0_8px_0px_#000] py-1' 
          // No topo: Transparente, mas pronto pro caos
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* LOGO NEO-BRUTALISTA */}
          <Link href="/" className="flex items-center space-x-3 group flex-shrink-0">
            <motion.div
              whileHover={{ rotate: -15, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`p-2 border-4 border-black shadow-[4px_4px_0px_#000] transition-colors ${scrolled ? 'bg-cyan-400' : 'bg-yellow-400'}`}
            >
              <Zap className="h-6 w-6 sm:h-8 sm:w-8 text-black fill-black" />
            </motion.div>
            <span className={`text-3xl sm:text-4xl text-black drop-shadow-[2px_2px_0px_#fff] ${titleFont.className}`}>
              ZANVEXIS
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center space-x-2 flex-1 justify-center">
            {mainNavItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-xl transition-all duration-200 border-4 ${
                    isActive
                      ? `bg-cyan-400 border-black shadow-[4px_4px_0px_#000] text-black ${titleFont.className}`
                      : `border-transparent text-black hover:bg-white hover:border-black hover:shadow-[4px_4px_0px_#000] font-bold ${handFont.className}`
                  } ${!scrolled && !isActive ? 'bg-white/80 backdrop-blur-sm border-black shadow-[2px_2px_0px_#000]' : ''}`}
                >
                  {item.label}
                </Link>
              )
            })}

            {/* DROPDOWN "MAIS" */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-1 px-4 py-2 text-xl border-4 transition-all duration-200 font-bold text-black ${
                  dropdownOpen ? 'bg-purple-400 border-black shadow-[4px_4px_0px_#000]' : 'border-transparent hover:bg-white hover:border-black hover:shadow-[4px_4px_0px_#000]'
                } ${!scrolled && !dropdownOpen ? 'bg-white/80 border-black shadow-[2px_2px_0px_#000]' : ''} ${handFont.className}`}
              >
                MAIS
                <ChevronDown className={`h-5 w-5 stroke-[3] transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.9 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full right-0 mt-4 w-56 bg-white border-8 border-black shadow-[8px_8px_0px_#000] z-50 overflow-hidden"
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <div className="flex flex-col">
                      {moreNavItems.map((item, idx) => {
                        if(!item.label) return null;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            onClick={() => setDropdownOpen(false)}
                            className={`px-4 py-3 text-xl font-bold text-black border-b-4 border-black last:border-b-0 hover:bg-yellow-400 transition-colors ${handFont.className}`}
                          >
                            {item.label}
                            {item.external && <span className="ml-2 text-sm">↗</span>}
                          </Link>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* AUTH / DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center space-x-4 flex-shrink-0">
            {isSignedIn ? (
              <div className="flex items-center space-x-4">
                <Link
                  href="/dashboard"
                  className={`px-6 py-2 bg-pink-500 text-white border-4 border-black shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-[2px_2px_0px_#000] active:translate-y-2 active:shadow-none transition-all text-xl ${titleFont.className}`}
                >
                  DASHBOARD
                </Link>
                <div className="bg-white p-1 border-4 border-black shadow-[4px_4px_0px_#000] rounded-full">
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "w-10 h-10 rounded-full",
                      },
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/sign-in"
                  className={`text-xl font-bold text-black bg-white px-4 py-2 border-4 border-black shadow-[4px_4px_0px_#000] hover:bg-gray-200 transition-colors ${handFont.className}`}
                >
                  LOGIN
                </Link>
                <Link
                  href="/sign-up"
                  className={`px-6 py-2 bg-green-400 text-black border-4 border-black shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-[2px_2px_0px_#000] active:translate-y-2 active:shadow-none transition-all text-xl ${titleFont.className}`}
                >
                  CADASTRO
                </Link>
              </div>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 bg-white border-4 border-black shadow-[4px_4px_0px_#000] active:translate-y-1 active:shadow-none transition-all flex-shrink-0 ml-4"
          >
            {isOpen ? <X className="h-6 w-6 text-black stroke-[3]" /> : <Menu className="h-6 w-6 text-black stroke-[3]" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU PANEL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-cyan-400 border-b-8 border-black overflow-hidden shadow-[0_8px_0px_#000]"
          >
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col space-y-4">
                
                {/* Links Principais Mobile */}
                <div className="bg-white border-4 border-black p-4 flex flex-col space-y-2 shadow-[6px_6px_0px_#000]">
                  {mainNavItems.map((item) => (
                    <Link
                      key={item.href} href={item.href} onClick={() => setIsOpen(false)}
                      className={`text-2xl border-b-4 border-dashed border-gray-300 last:border-b-0 pb-2 pt-2 ${
                        pathname === item.href ? `text-purple-600 ${titleFont.className}` : `text-black font-bold ${handFont.className}`
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  {moreNavItems.map((item) => {
                    if(!item.label) return null;
                    return (
                      <Link
                        key={item.href} href={item.href} onClick={() => setIsOpen(false)}
                        className={`text-2xl text-gray-700 font-bold border-b-4 border-dashed border-gray-300 last:border-b-0 pb-2 pt-2 ${handFont.className}`}
                      >
                        + {item.label}
                      </Link>
                    )
                  })}
                </div>

                {/* Auth Mobile */}
                <div className="flex flex-col gap-4 pt-4">
                  {!isSignedIn ? (
                    <>
                      <Link href="/sign-in" onClick={() => setIsOpen(false)} className={`w-full py-3 bg-white text-center text-black border-4 border-black shadow-[4px_4px_0px_#000] text-2xl ${handFont.className}`}>
                        LOGIN
                      </Link>
                      <Link href="/sign-up" onClick={() => setIsOpen(false)} className={`w-full py-3 bg-green-400 text-center text-black border-4 border-black shadow-[4px_4px_0px_#000] text-2xl ${titleFont.className}`}>
                        CADASTRAR GRÁTIS
                      </Link>
                    </>
                  ) : (
                    <div className="flex items-center justify-between bg-white border-4 border-black p-4 shadow-[4px_4px_0px_#000]">
                      <Link href="/dashboard" onClick={() => setIsOpen(false)} className={`text-2xl text-black ${titleFont.className}`}>
                        MEU DASHBOARD
                      </Link>
                      <UserButton appearance={{ elements: { avatarBox: "w-10 h-10 border-2 border-black" } }} />
                    </div>
                  )}
                </div>

              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header