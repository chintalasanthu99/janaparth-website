import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://janaparth.in',
      lastModified: new Date(),
    },
    {
      url: 'https://janaparth.in/privacy',
      lastModified: new Date(),
    },
    {
      url: 'https://janaparth.in/terms',
      lastModified: new Date(),
    },
    {
      url: 'https://janaparth.in/refund',
      lastModified: new Date(),
    },
    {
      url: 'https://janaparth.in/contact',
      lastModified: new Date(),
    },
  ]
}