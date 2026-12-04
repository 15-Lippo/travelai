import type { MetadataRoute } from 'next'
import { EXAMPLE_TRIPS } from '@/lib/example-trips'

function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return 'http://localhost:3000'
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl()
  const staticPaths = ['', '/privacy', '/cookie', '/termini', '/contatti']
  const examplePaths = EXAMPLE_TRIPS.map((trip) => `/esempi/${trip.slug}`)

  return [...staticPaths, ...examplePaths].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path.startsWith('/esempi') ? 'monthly' : 'yearly',
    priority: path === '' ? 1 : 0.6,
  }))
}
