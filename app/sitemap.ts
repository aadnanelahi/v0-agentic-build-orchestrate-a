import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://www.techsightinnovation.com', lastModified: new Date(), priority: 1 },
    { url: 'https://www.techsightinnovation.com/case-studies', lastModified: new Date(), priority: 0.8 },
    { url: 'https://www.techsightinnovation.com/contact', lastModified: new Date(), priority: 0.8 },
  ]
}
