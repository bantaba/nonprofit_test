/**
 * Unit Tests for Metadata Generation Functions
 * Validates: Requirements 6.1, 6.2
 */

import {
  generateOpenGraphMetadata,
  generateTwitterCardMetadata,
  generateTestimonialMetadata,
  generateProgramMetadata,
  generateShareableUrl,
  generateMultilingualMetadata,
  generateOrganizationStructuredData,
  generateProgramStructuredData,
  generateTestimonialStructuredData,
  generateBreadcrumbStructuredData,
  generateFAQStructuredData,
  generateWebPageStructuredData,
  combineStructuredData
} from '../metadata'

describe('Metadata Generation Functions', () => {
  describe('generateOpenGraphMetadata', () => {
    test('generates basic Open Graph metadata', () => {
      const result = generateOpenGraphMetadata({
        title: 'Test Title',
        description: 'Test Description',
        url: 'https://example.com/test'
      })

      expect(result.title).toBe('Test Title')
      expect(result.description).toBe('Test Description')
      expect(result.url).toBe('https://example.com/test')
      expect(result.siteName).toBe('The Welfare Team')
      expect(result.type).toBe('website')
      expect(result.locale).toBe('en')
    })

    test('includes image metadata when provided', () => {
      const result = generateOpenGraphMetadata({
        title: 'Test',
        description: 'Test',
        url: 'https://example.com',
        image: 'https://example.com/image.jpg'
      })

      expect(result.images).toBeDefined()
      expect(result.images).toHaveLength(1)
      expect(result.images![0].url).toBe('https://example.com/image.jpg')
      expect(result.images![0].width).toBe(1200)
      expect(result.images![0].height).toBe(630)
    })

    test('accepts custom type and locale', () => {
      const result = generateOpenGraphMetadata({
        title: 'Article',
        description: 'Article Description',
        url: 'https://example.com/article',
        type: 'article',
        locale: 'fr'
      })

      expect(result.type).toBe('article')
      expect(result.locale).toBe('fr')
    })
  })

  describe('generateTwitterCardMetadata', () => {
    test('generates basic Twitter card metadata', () => {
      const result = generateTwitterCardMetadata({
        card: 'summary',
        title: 'Test Title',
        description: 'Test Description'
      })

      expect(result.card).toBe('summary')
      expect(result.title).toBe('Test Title')
      expect(result.description).toBe('Test Description')
      expect(result.creator).toBe('@welfareteam')
      expect(result.site).toBe('@welfareteam')
    })

    test('includes image when provided', () => {
      const result = generateTwitterCardMetadata({
        card: 'summary_large_image',
        title: 'Test',
        description: 'Test',
        image: 'https://example.com/image.jpg'
      })

      expect(result.images).toBeDefined()
      expect(result.images).toContain('https://example.com/image.jpg')
    })

    test('accepts custom creator and site', () => {
      const result = generateTwitterCardMetadata({
        card: 'summary',
        title: 'Test',
        description: 'Test',
        creator: '@custom',
        site: '@customsite'
      })

      expect(result.creator).toBe('@custom')
      expect(result.site).toBe('@customsite')
    })
  })

  describe('generateTestimonialMetadata', () => {
    test('generates metadata for testimonial', () => {
      const testimonial = {
        id: 'test-123',
        body: 'This is a great testimonial about the program.',
        author: { name: 'John Doe' },
        program: 'Education Support'
      }

      const result = generateTestimonialMetadata(testimonial)

      expect(result.title).toContain('John Doe')
      expect(result.description).toBe(testimonial.body)
      expect(result.openGraph).toBeDefined()
      expect(result.twitter).toBeDefined()
    })

    test('truncates long testimonial descriptions', () => {
      const longBody = 'A'.repeat(200)
      const testimonial = {
        id: 'test-123',
        body: longBody,
        author: { name: 'Jane Smith' }
      }

      const result = generateTestimonialMetadata(testimonial)

      expect(result.description).toHaveLength(160)
      expect(result.description).toContain('...')
    })
  })

  describe('generateProgramMetadata', () => {
    test('generates metadata for program', () => {
      const program = {
        id: 'education',
        name: 'Education Support',
        description: 'Helping students succeed'
      }

      const result = generateProgramMetadata(program)

      expect(result.title).toContain('Education Support')
      expect(result.description).toBe('Helping students succeed')
      expect(result.openGraph).toBeDefined()
      expect(result.twitter).toBeDefined()
    })
  })

  describe('generateShareableUrl', () => {
    test('generates URL with default tracking parameters', () => {
      const url = generateShareableUrl('/programs')

      expect(url).toContain('utm_source=social_share')
      expect(url).toContain('utm_medium=social')
      expect(url).toContain('/programs')
    })

    test('includes custom parameters', () => {
      const url = generateShareableUrl('/programs', {
        utm_campaign: 'summer2024',
        utm_content: 'education'
      })

      expect(url).toContain('utm_campaign=summer2024')
      expect(url).toContain('utm_content=education')
      expect(url).toContain('utm_source=social_share')
    })

    test('properly encodes special characters in parameters', () => {
      const url = generateShareableUrl('/test', {
        custom: 'value with spaces'
      })

      expect(url).toContain('custom=value+with+spaces')
    })
  })

  describe('generateMultilingualMetadata', () => {
    test('generates metadata with alternate language links', () => {
      const result = generateMultilingualMetadata({
        title: 'Test Page',
        description: 'Test Description',
        path: '/about',
        locale: 'en'
      })

      expect(result.title).toBe('Test Page')
      expect(result.description).toBe('Test Description')
      expect(result.alternates).toBeDefined()
      expect(result.alternates!.languages).toBeDefined()
    })

    test('includes hreflang for all locales', () => {
      const result = generateMultilingualMetadata({
        title: 'Test',
        description: 'Test',
        path: '/programs',
        locale: 'en',
        alternateLocales: ['en', 'ar', 'fr']
      })

      const languages = result.alternates!.languages as Record<string, string>
      expect(languages.en).toBeDefined()
      expect(languages.ar).toBeDefined()
      expect(languages.fr).toBeDefined()
      expect(languages['x-default']).toBeDefined()
    })

    test('sets correct canonical URL for non-English locale', () => {
      const result = generateMultilingualMetadata({
        title: 'Test',
        description: 'Test',
        path: '/about',
        locale: 'fr'
      })

      expect(result.alternates!.canonical).toContain('/fr/about')
    })
  })

  describe('generateOrganizationStructuredData', () => {
    test('generates organization schema with default locale', () => {
      const result = generateOrganizationStructuredData()

      expect(result['@context']).toBe('https://schema.org')
      expect(result['@type']).toBe('Organization')
      expect(result.name).toBe('The Welfare Team Inc')
      expect(result.contactPoint).toBeDefined()
      expect(result.address).toBeDefined()
    })

    test('includes alternate name for Arabic locale', () => {
      const result = generateOrganizationStructuredData('ar')

      expect(result.alternateName).toBe('فريق الرعاية')
    })

    test('includes alternate name for French locale', () => {
      const result = generateOrganizationStructuredData('fr')

      expect(result.alternateName).toBe("L'Équipe de Bien-être")
    })
  })

  describe('generateProgramStructuredData', () => {
    test('generates program service schema', () => {
      const program = {
        name: 'Education Support',
        description: 'Helping students succeed',
        id: 'education'
      }

      const result = generateProgramStructuredData(program)

      expect(result['@type']).toBe('Service')
      expect(result.name).toBe('Education Support')
      expect(result.description).toBe('Helping students succeed')
      expect(result.provider).toBeDefined()
      expect(result.serviceType).toBe('Community Service')
    })
  })

  describe('generateTestimonialStructuredData', () => {
    test('generates review schema for testimonial', () => {
      const testimonial = {
        id: 'test-123',
        body: 'Great service!',
        author: { name: 'John Doe' },
        program: 'Education'
      }

      const result = generateTestimonialStructuredData(testimonial)

      expect(result['@type']).toBe('Review')
      expect(result.reviewBody).toBe('Great service!')
      expect(result.author.name).toBe('John Doe')
      expect(result.reviewRating).toBeDefined()
      expect(result.reviewRating.ratingValue).toBe(5)
    })
  })

  describe('generateBreadcrumbStructuredData', () => {
    test('generates breadcrumb list schema', () => {
      const items = [
        { name: 'Home', path: '/' },
        { name: 'Programs', path: '/programs' },
        { name: 'Education', path: '/programs/education' }
      ]

      const result = generateBreadcrumbStructuredData(items)

      expect(result['@type']).toBe('BreadcrumbList')
      expect(result.itemListElement).toHaveLength(3)
      expect(result.itemListElement[0].position).toBe(1)
      expect(result.itemListElement[0].name).toBe('Home')
    })
  })

  describe('generateFAQStructuredData', () => {
    test('generates FAQ page schema', () => {
      const faqs = [
        { question: 'What is this?', answer: 'This is a test' },
        { question: 'How does it work?', answer: 'It works well' }
      ]

      const result = generateFAQStructuredData(faqs)

      expect(result['@type']).toBe('FAQPage')
      expect(result.mainEntity).toHaveLength(2)
      expect(result.mainEntity[0]['@type']).toBe('Question')
      expect(result.mainEntity[0].acceptedAnswer['@type']).toBe('Answer')
    })
  })

  describe('generateWebPageStructuredData', () => {
    test('generates web page schema with language info', () => {
      const page = {
        name: 'About Us',
        description: 'Learn about our organization',
        path: '/about'
      }

      const result = generateWebPageStructuredData(page, 'en')

      expect(result['@type']).toBe('WebPage')
      expect(result.name).toBe('About Us')
      expect(result.inLanguage).toBe('en')
      expect(result.isPartOf).toBeDefined()
    })
  })

  describe('combineStructuredData', () => {
    test('returns single object when only one provided', () => {
      const data = { '@type': 'Organization', name: 'Test' }
      const result = combineStructuredData(data)

      expect(result).toEqual(data)
    })

    test('combines multiple objects into @graph', () => {
      const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Test' }
      const page = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Page' }

      const result = combineStructuredData(org, page)

      expect(result['@context']).toBe('https://schema.org')
      expect(result['@graph']).toHaveLength(2)
      expect(result['@graph'][0]['@type']).toBe('Organization')
      expect(result['@graph'][1]['@type']).toBe('WebPage')
    })
  })
})
