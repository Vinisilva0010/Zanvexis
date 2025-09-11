'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap, ChevronDown } from 'lucide-react'
import { useUser, UserButton } from '@clerk/nextjs'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const pathname = usePathname()
  const { isSignedIn } = useUser()

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Navegação principal (mais importantes)
  const mainNavItems = [
    { href: '/', label: 'Home' },
    { href: '/automacoes', label: 'Automações' },
    { href: '/automacoes-pro', label: 'Premium' },
    { href: '/setup', label: 'Setup' },
    { href: '/planos', label: 'Planos' },
  ]

  // Itens secundários (dropdown "Mais")
  const moreNavItems = [
    { href: '/personalizadas', label: 'Personalizadas' },
    { href: '/token', label: 'ZVX Token' },
    { href: '/contato', label: 'Contato' },
    { href: 'https://zanvexis-store.vercel.app/', label: 'Loja', external: true },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-dark-bg/90 backdrop-blur-md border-b border-cyber-blue/30' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group flex-shrink-0">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <Zap className="h-8 w-8 text-cyber-blue" />
              <div className="absolute inset-0 bg-cyber-blue/20 blur-xl rounded-full group-hover:bg-cyber-blue/40 transition-all duration-300" />
            </motion.div>
            <span className="text-2xl font-cyber font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
              ZANVEXIS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 flex-1 justify-center">
            {mainNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 text-sm font-tech font-medium tracking-wide transition-all duration-300 group ${
                  pathname === item.href
                    ? 'text-cyber-blue'
                    : 'text-gray-300 hover:text-cyber-blue'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-300 ${
                    pathname === item.href
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}

            {/* Dropdown "Mais" */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="relative px-3 py-2 text-sm font-tech font-medium tracking-wide transition-all duration-300 group text-gray-300 hover:text-cyber-blue flex items-center space-x-1"
              >
                <span>Mais</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-300 w-0 group-hover:w-full`} />
              </button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-48 bg-dark-bg/95 backdrop-blur-md border border-cyber-blue/30 rounded-lg shadow-xl"
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <div className="py-2">
                      {moreNavItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          onClick={() => setDropdownOpen(false)}
                          className={`block px-4 py-3 text-sm font-tech font-medium transition-all duration-300 ${
                            pathname === item.href
                              ? 'text-cyber-blue bg-cyber-blue/10'
                              : 'text-gray-300 hover:text-cyber-blue hover:bg-cyber-blue/5'
                          }`}
                        >
                          {item.label}
                          {item.external && (
                            <span className="ml-2 text-xs text-gray-500">↗</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Auth Section - Fixo à direita */}
          <div className="hidden lg:flex items-center space-x-4 flex-shrink-0">
            {isSignedIn ? (
              <div className="flex items-center space-x-3">
                <Link
                  href="/dashboard"
                  className="cyber-button text-sm px-4 py-2"
                >
                  Dashboard
                </Link>
                <div className="flex-shrink-0">
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "w-10 h-10 border-2 border-cyber-blue/50 hover:border-cyber-blue transition-colors",
                      },
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  href="/sign-in"
                  className="text-gray-300 hover:text-cyber-blue transition-colors font-tech font-medium px-3 py-2"
                >
                  Login
                </Link>
                <Link
                  href="/sign-up"
                  className="cyber-button text-sm px-4 py-2"
                >
                  Cadastro
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-cyber-blue transition-colors flex-shrink-0 ml-4"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-dark-bg/95 backdrop-blur-md border-t border-cyber-blue/30"
          >
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col space-y-2">
                {/* Navegação principal mobile */}
                {mainNavItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 text-sm font-tech font-medium tracking-wide transition-all duration-300 border border-transparent hover:border-cyber-blue/30 rounded-md ${
                      pathname === item.href
                        ? 'text-cyber-blue bg-cyber-blue/10'
                        : 'text-gray-300 hover:text-cyber-blue hover:bg-cyber-blue/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                
                {/* Separador */}
                <div className="border-t border-cyber-blue/20 my-2"></div>
                
                {/* Navegação secundária mobile */}
                {moreNavItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 text-sm font-tech font-medium tracking-wide transition-all duration-300 border border-transparent hover:border-cyber-blue/30 rounded-md ${
                      pathname === item.href
                        ? 'text-cyber-blue bg-cyber-blue/10'
                        : 'text-gray-300 hover:text-cyber-blue hover:bg-cyber-blue/5'
                    }`}
                  >
                    {item.label}
                    {item.external && (
                      <span className="ml-2 text-xs text-gray-500">↗</span>
                    )}
                  </Link>
                ))}

                {/* Auth mobile */}
                {!isSignedIn && (
                  <>
                    <div className="border-t border-cyber-blue/20 my-2"></div>
                    <Link
                      href="/sign-in"
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-3 text-sm font-tech font-medium text-gray-300 hover:text-cyber-blue hover:bg-cyber-blue/5 border border-transparent hover:border-cyber-blue/30 rounded-md transition-all duration-300"
                    >
                      Login
                    </Link>
                    <Link
                      href="/sign-up"
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-3 text-sm font-tech font-medium text-center cyber-button"
                    >
                      Cadastro
                    </Link>
                  </>
                )}
                
                {/* Dashboard mobile */}
                {isSignedIn && (
                  <>
                    <div className="border-t border-cyber-blue/20 my-2"></div>
                    <Link
                      href="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-3 text-sm font-tech font-medium text-center cyber-button"
                    >
                      Dashboard
                    </Link>
                    <div className="px-4 py-2">
                      <UserButton
                        appearance={{
                          elements: {
                            avatarBox: "w-10 h-10 border-2 border-cyber-blue/50",
                          },
                        }}
                      />
                    </div>
                  </>
                )}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header