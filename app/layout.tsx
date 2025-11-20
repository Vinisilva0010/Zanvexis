import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { dark } from '@clerk/themes'
import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'
import GoogleTranslator from '@/app/components/GoogleTranslator';
import GoogleTranslateFix from '@/app/components/GoogleTranslateFix';

export const metadata: Metadata = {
  title: 'Zanvexis | Desenvolvimento Web, Apps e Automação Digital',
  description: 'A Zanvexis cria apps, automações e soluções digitais para empresas e empreendedores. Transforme suas ideias em produtos com tecnologia de ponta!',
  keywords: ['zanvexis', 'desenvolvimento web', 'apps', 'automação', 'PWA', 'soluções digitais', 'inteligência artificial', 'tecnologia', 'Vinicius Pontual'],
  authors: [{ name: 'Vinicius Pontual' }],
  openGraph: {
    title: 'Zanvexis | Desenvolvimento Web, Apps e Automação Digital',
    description: 'Empresa focada em criar apps e automações para negócios digitais.',
    url: 'https://zanvexis.com',
    siteName: 'Zanvexis',
    images: [
      {
        url: 'https://zanvexis.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Zanvexis - Desenvolvimento e Automação',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zanvexis | Desenvolvimento Web, Apps e Automação',
    description: 'Apps, automações e tecnologia para negócios digitais.',
    images: ['https://zanvexis.com/og-image.jpg'],
  },
  metadataBase: new URL('https://zanvexis.com'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
        variables: {
          colorPrimary: '#00f5ff',
          colorBackground: '#0a0a0f',
          colorInputBackground: '#1a1a2e',
          colorInputText: '#ffffff',
        },
      }}
    >
      <html lang="pt-BR">
        <head>
        <meta name="google-site-verification" content="QuRgiL70MlGbEKhROyOrhw9BfSM3evogJSsdU2a5G5s" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </head>
        <body className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
          <GoogleTranslateFix />
            {children}
          </main>
          <Footer />
          <GoogleTranslator />
        </body>
      </html>
    </ClerkProvider>
  )
}
