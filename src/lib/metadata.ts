import { Metadata } from 'next'

interface OpenGraphData {
  title: string
  description: string
  url: string
  image?: string
  type?: 'website' | 'article'
  siteName?: string
  locale?: string
}

interface TwitterCardData {
  card: 'summary' | 'summary_large_image'
  title: string
  description: string
  image?: string
  creator?: string
  site?: string
}

interface MultilingualMetadataOptions {
  title: string
  description: string
  path: string
  locale: string
  alternateLocales?: string[]
  image?: string
  type?: 'website' | 'article'
  structuredData?: Record<string, any>
}

export function generateOpenGraphMetadata({
  title,
  description,
  url,
  image,
  type = 'website',
  siteName = 'The Welfare Team',
  locale = 'en'
}: OpenGraphData): Metadata['openGraph'] {
  return {
    title,
    description,
    url,
    siteName,
    type,
    locale,
    ...(image && {
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    })
  }
}

export function generateTwitterCardMetadata({
  card,
  title,
  description,
  image,
  creator = '@welfareteam',
  site = '@welfareteam'
}: TwitterCardData): Metadata['twitter'] {
  return {
    card,
    title,
    description,
    creator,
    site,
    ...(image && {
      images: [image]
    })
  }
}

export function generateTestimonialMetadata(testimonial: {
  id: string
  body: string
  author: { name: string }
  program?: string
}): Metadata {
  const title = `${testimonial.author.name}'s Story - The Welfare Team`
  const description = testimonial.body.length > 160 
    ? `${testimonial.body.substring(0, 157)}...` 
    : testimonial.body
  const url = `${process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'}/testimonials/${testimonial.id}`

  return {
    title,
    description,
    openGraph: generateOpenGraphMetadata({
      title,
      description,
      url,
      type: 'article'
    }),
    twitter: generateTwitterCardMetadata({
      card: 'summary',
      title,
      description
    })
  }
}

export function generateProgramMetadata(program: {
  id: string
  name: string
  description: string
}): Metadata {
  const title = `${program.name} - The Welfare Team`
  const description = program.description
  const url = `${process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'}/programs/${program.id}`

  return {
    title,
    description,
    openGraph: generateOpenGraphMetadata({
      title,
      description,
      url,
      type: 'article'
    }),
    twitter: generateTwitterCardMetadata({
      card: 'summary_large_image',
      title,
      description
    })
  }
}

export function generateShareableUrl(
  path: string, 
  params?: Record<string, string>
): string {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
  const url = new URL(path, baseUrl)
  
  // Add tracking parameters
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value)
    })
  }
  
  // Add default tracking parameters
  url.searchParams.set('utm_source', 'social_share')
  url.searchParams.set('utm_medium', 'social')
  
  return url.toString()
}

/**
 * Generate comprehensive multilingual metadata with hreflang support
 */
export function generateMultilingualMetadata({
  title,
  description,
  path,
  locale,
  alternateLocales = ['en', 'ar', 'fr'],
  image,
  type = 'website',
  structuredData
}: MultilingualMetadataOptions): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
  const currentUrl = `${baseUrl}${locale === 'en' ? '' : `/${locale}`}${path}`
  
  // Generate alternate language URLs for hreflang
  const alternates: Record<string, string> = {}
  alternateLocales.forEach(altLocale => {
    alternates[altLocale] = `${baseUrl}${altLocale === 'en' ? '' : `/${altLocale}`}${path}`
  })
  
  // Add x-default to point to English version for international users
  alternates['x-default'] = `${baseUrl}${path}`

  const metadata: Metadata = {
    title,
    description,
    alternates: {
      canonical: currentUrl,
      languages: alternates
    },
    openGraph: generateOpenGraphMetadata({
      title,
      description,
      url: currentUrl,
      image,
      type,
      locale: getOpenGraphLocale(locale)
    }),
    twitter: generateTwitterCardMetadata({
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      image
    }),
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
    // Add language metadata
    other: {
      'language': locale,
      'content-language': locale,
    }
  }

  // Add structured data if provided
  if (structuredData) {
    const ldJson: Record<string, string> = {
      'application/ld+json': JSON.stringify(structuredData)
    }
    metadata.other = {
      ...metadata.other,
      ...ldJson
    }
  }

  return metadata
}

/**
 * Convert locale to OpenGraph locale format
 */
function getOpenGraphLocale(locale: string): string {
  const localeMap: Record<string, string> = {
    'en': 'en_US',
    'ar': 'ar_AR',
    'fr': 'fr_FR'
  }
  return localeMap[locale] || 'en_US'
}

/**
 * Generate organization structured data
 */
export function generateOrganizationStructuredData(locale: string = 'en'): Record<string, any> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'The Welfare Team Inc',
    alternateName: locale === 'ar' ? 'فريق الرعاية' : locale === 'fr' ? "L'Équipe de Bien-être" : 'The Welfare Team',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    description: locale === 'ar' 
      ? 'تلتزم شركة فريق الرعاية بتحسين الحياة من خلال البرامج المبتكرة والتواصل المجتمعي والمبادرات المستدامة'
      : locale === 'fr'
      ? 'The Welfare Team Inc se consacre à l\'amélioration des vies grâce à des programmes innovants'
      : 'The Welfare Team Inc is dedicated to improving lives through innovative programs and community outreach',
    sameAs: [
      'https://facebook.com/welfareteam',
      'https://twitter.com/welfareteam',
      'https://linkedin.com/company/welfareteam'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-0123',
      contactType: 'customer service',
      availableLanguage: ['English', 'Arabic', 'French']
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Community Street',
      addressLocality: 'Community City',
      addressRegion: 'State',
      postalCode: '12345',
      addressCountry: 'US'
    }
  }
}

/**
 * Generate program structured data
 */
export function generateProgramStructuredData(
  program: { name: string; description: string; id: string },
  locale: string = 'en'
): Record<string, any> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: program.name,
    description: program.description,
    provider: {
      '@type': 'Organization',
      name: 'The Welfare Team Inc',
      url: baseUrl
    },
    url: `${baseUrl}${locale === 'en' ? '' : `/${locale}`}/programs/${program.id}`,
    serviceType: 'Community Service',
    areaServed: {
      '@type': 'Place',
      name: 'Global'
    }
  }
}

/**
 * Generate testimonial structured data
 */
export function generateTestimonialStructuredData(
  testimonial: { body: string; author: { name: string }; program?: string; id: string },
  locale: string = 'en'
): Record<string, any> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    reviewBody: testimonial.body,
    author: {
      '@type': 'Person',
      name: testimonial.author.name
    },
    itemReviewed: {
      '@type': 'Organization',
      name: 'The Welfare Team Inc',
      url: baseUrl
    },
    url: `${baseUrl}${locale === 'en' ? '' : `/${locale}`}/testimonials/${testimonial.id}`,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: 5,
      bestRating: 5
    }
  }
}

/**
 * Generate breadcrumb structured data
 */
export function generateBreadcrumbStructuredData(
  items: Array<{ name: string; path: string }>,
  locale: string = 'en'
): Record<string, any> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
  
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${locale === 'en' ? '' : `/${locale}`}${item.path}`
    }))
  }
}

/**
 * Generate FAQ structured data
 */
export function generateFAQStructuredData(
  faqs: Array<{ question: string; answer: string }>
): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  }
}

/**
 * Generate WebPage structured data with multilingual support
 */
export function generateWebPageStructuredData(
  page: { name: string; description: string; path: string },
  locale: string = 'en',
  alternateLocales: string[] = ['en', 'ar', 'fr']
): Record<string, any> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
  const currentUrl = `${baseUrl}${locale === 'en' ? '' : `/${locale}`}${page.path}`
  
  // Generate alternate language URLs
  const alternateUrls = alternateLocales.map(altLocale => ({
    '@type': 'WebPage',
    url: `${baseUrl}${altLocale === 'en' ? '' : `/${altLocale}`}${page.path}`,
    inLanguage: altLocale
  }))
  
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.name,
    description: page.description,
    url: currentUrl,
    inLanguage: locale,
    isPartOf: {
      '@type': 'WebSite',
      name: 'The Welfare Team Inc',
      url: baseUrl
    },
    potentialAction: {
      '@type': 'ReadAction',
      target: [currentUrl]
    },
    // Add alternate language versions
    ...(alternateUrls.length > 0 && {
      translationOfWork: alternateUrls
    })
  }
}

/**
 * Combine multiple structured data objects
 */
export function combineStructuredData(...dataObjects: Record<string, any>[]): Record<string, any> {
  // If only one object, return it directly
  if (dataObjects.length === 1) {
    return dataObjects[0]
  }
  
  // Multiple objects - wrap in @graph
  return {
    '@context': 'https://schema.org',
    '@graph': dataObjects.map(obj => {
      // Remove @context from individual objects since it's at the top level
      const { '@context': _, ...rest } = obj
      return rest
    })
  }
}