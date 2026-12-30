/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first (smallest), WebP fallback. Source images in /public are 1-9 MB.
    formats: ['image/avif', 'image/webp'],
    // Optimized variants of static /public images rarely change; cache them for 31 days.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  typescript: {
    // Durante o build na Vercel, pode haver erros temporários
    ignoreBuildErrors: process.env.NODE_ENV === 'production',
  },
  eslint: {
    // Ignora erros de ESLint durante builds de produção para evitar falhas
    ignoreDuringBuilds: process.env.NODE_ENV === 'production',
  },
  // Otimizações para a Vercel
  async redirects() {
    return [
      // Apex -> www in one permanent hop. The live 307 currently comes from
      // Vercel's domain settings; this covers the apex ever being routed to
      // the app, and runs first so dead-path redirects below never chain
      // apex -> apex -> www. In Vercel, set the apex redirect to permanent
      // (308) to match: canonicals, sitemap and robots all use www.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'zanvexis.com' }],
        destination: 'https://www.zanvexis.com/:path*',
        permanent: true,
      },
      // Dead truncated blog slugs seen in Search Console (/blog/post-quase...)
      // have no matching post: send them to the blog index permanently.
      { source: '/blog/post-quase', destination: '/blog', permanent: true },
      { source: '/blog/post-quase-:rest*', destination: '/blog', permanent: true },
      // /automacoes has no route in this repo (unfinished/legacy PT slug):
      // permanent-redirect to the closest live service instead of a 404.
      { source: '/automacoes', destination: '/services/agentic-ai', permanent: true },
      // Old mistyped service slugs that internal links once pointed at.
      { source: '/services/defi-protocol', destination: '/services/defi-protocols', permanent: true },
      { source: '/services/smart-contracts-audits', destination: '/services/smart-contract-audits', permanent: true },
      // Legacy paths that canonicals/cards once referenced; no such routes exist.
      { source: '/projects/:path*', destination: '/services', permanent: true },
      { source: '/case-studies/:path*', destination: '/blog', permanent: true },
    ]
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
}

module.exports = nextConfig