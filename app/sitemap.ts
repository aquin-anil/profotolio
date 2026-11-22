import type { MetadataRoute } from 'next'

const siteUrl = 'https://v0-aquin.vercel.app'
const siteLastModified = new Date('2026-11-20T00:00:00.000Z')

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: siteLastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: siteLastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
}
