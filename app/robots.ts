// app/robots.ts
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/dashboard/', '/premium-dashboard/', '/debug-premium/', '/test-*'],
      },
    ],
    sitemap: 'https://zanvexis.com/sitemap.xml',
  }
}
