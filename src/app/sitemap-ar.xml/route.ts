import { generateLocaleSitemap } from '@/lib/sitemap'

export async function GET() {
  const sitemap = generateLocaleSitemap('ar')
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.map(entry => {
  const path = entry.url.replace(`${baseUrl}/ar`, '')
  return `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${entry.lastModified instanceof Date ? entry.lastModified.toISOString() : entry.lastModified}</lastmod>
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}${path}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}/ar${path}" />
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr${path}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${path}" />
  </url>`
}).join('\n')}
</urlset>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  })
}