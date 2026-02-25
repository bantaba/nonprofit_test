import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://thewelfareteaminc.org';
  const locales = ['en', 'es'];
  
  // Define all pages
  const pages = [
    '',
    '/about',
    '/programs',
    '/contact',
    '/testimonials',
    '/announcements',
  ];
  
  // Generate sitemap entries for all pages and locales
  const sitemapEntries: MetadataRoute.Sitemap = [];
  
  for (const locale of locales) {
    for (const page of pages) {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? 1.0 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map(l => [l, `${baseUrl}/${l}${page}`])
          ),
        },
      });
    }
  }
  
  return sitemapEntries;
}
