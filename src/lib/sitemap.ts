import { MetadataRoute } from 'next'

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
const locales = ['en', 'ar', 'fr']

// Static pages that exist in all languages
const staticPages = [
  '',
  '/about',
  '/programs',
  '/announcements', 
  '/testimonials',
  '/contact',
  '/search',
  '/impact'
]

/**
 * Generate sitemap entries for all locales
 */
export function generateSitemapEntries(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  
  staticPages.forEach(page => {
    locales.forEach(locale => {
      const url = locale === 'en' 
        ? `${baseUrl}${page}`
        : `${baseUrl}/${locale}${page}`
      
      entries.push({
        url,
        lastModified: new Date(),
        changeFrequency: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? 1 : 0.8
      })
    })
  })
  
  return entries
}

/**
 * Generate language-specific sitemap
 */
export function generateLocaleSitemap(locale: string): MetadataRoute.Sitemap {
  return staticPages.map(page => {
    const url = locale === 'en' 
      ? `${baseUrl}${page}`
      : `${baseUrl}/${locale}${page}`
    
    return {
      url,
      lastModified: new Date(),
      changeFrequency: page === '' ? 'daily' : 'weekly',
      priority: page === '' ? 1 : 0.8
    }
  })
}

/**
 * Generate robots.txt content with sitemap references
 */
export function generateRobotsContent(): string {
  const sitemapUrls = locales.map(locale => 
    `Sitemap: ${baseUrl}/sitemap-${locale}.xml`
  ).join('\n')
  
  return `User-agent: *
Allow: /

# Language-specific sitemaps
${sitemapUrls}

# Main sitemap
Sitemap: ${baseUrl}/sitemap.xml`
}