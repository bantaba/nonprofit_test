/**
 * Property-Based Test for SEO Metadata Completeness
 * Feature: modern-react-rebuild, Property 8: SEO metadata completeness
 * 
 * **Validates: Requirements 5.5**
 * 
 * This test verifies that for any page and language combination,
 * proper SEO metadata including language tags is present in the HTML output.
 */

import * as fc from 'fast-check'
import {
  generateMultilingualMetadata,
  generateOrganizationStructuredData,
  generateWebPageStructuredData,
  combineStructuredData
} from '../metadata'

// Arbitraries for generating test data
const localeArbitrary = fc.constantFrom('en', 'ar', 'fr')

const pathArbitrary = fc.oneof(
  fc.constant('/'),
  fc.constant('/about'),
  fc.constant('/programs'),
  fc.constant('/contact'),
  fc.constant('/testimonials'),
  fc.stringMatching(/^\/[a-z-]+$/).filter(s => s.length > 1 && s.length < 30)
)

const pageArbitrary = fc.record({
  title: fc.string({ minLength: 5, maxLength: 100 }),
  description: fc.string({ minLength: 20, maxLength: 200 }),
  path: pathArbitrary,
  locale: localeArbitrary,
  image: fc.option(fc.webUrl(), { nil: undefined })
})

describe('Property 8: SEO metadata completeness', () => {
  /**
   * Property: For any page and language combination, proper SEO metadata 
   * including language tags should be present in the HTML output
   */
  test('generates complete SEO metadata for any page and locale combination', () => {
    fc.assert(
      fc.property(pageArbitrary, (page) => {
        const metadata = generateMultilingualMetadata({
          title: page.title,
          description: page.description,
          path: page.path,
          locale: page.locale,
          image: page.image
        })

        // Property 1: Title and description must be present and non-empty
        expect(metadata.title).toBeDefined()
        expect(metadata.title).toBe(page.title)
        expect(metadata.description).toBeDefined()
        expect(metadata.description).toBe(page.description)

        // Property 2: Canonical URL must be present
        expect(metadata.alternates).toBeDefined()
        expect(metadata.alternates!.canonical).toBeDefined()
        expect(typeof metadata.alternates!.canonical).toBe('string')
        expect(metadata.alternates!.canonical).toContain(page.path)

        // Property 3: Language alternates (hreflang) must be present for all supported locales
        expect(metadata.alternates!.languages).toBeDefined()
        const languages = metadata.alternates!.languages as Record<string, string>
        
        // Must have entries for all supported locales
        expect(languages.en).toBeDefined()
        expect(languages.ar).toBeDefined()
        expect(languages.fr).toBeDefined()
        expect(languages['x-default']).toBeDefined()

        // Each language URL must be properly formatted
        Object.entries(languages).forEach(([locale, url]) => {
          expect(url).toMatch(/^https?:\/\//)
          expect(url).toContain(page.path)
        })

        // Property 4: Open Graph metadata must be complete
        expect(metadata.openGraph).toBeDefined()
        expect(metadata.openGraph!.title).toBe(page.title)
        expect(metadata.openGraph!.description).toBe(page.description)
        expect(metadata.openGraph!.url).toBeDefined()
        expect(metadata.openGraph!.siteName).toBe('The Welfare Team')
        expect(metadata.openGraph!.type).toBeDefined()
        expect(metadata.openGraph!.locale).toBeDefined()

        // Property 5: Twitter Card metadata must be complete
        expect(metadata.twitter).toBeDefined()
        expect(metadata.twitter!.card).toBeDefined()
        expect(metadata.twitter!.title).toBe(page.title)
        expect(metadata.twitter!.description).toBe(page.description)
        expect(metadata.twitter!.creator).toBe('@welfareteam')
        expect(metadata.twitter!.site).toBe('@welfareteam')

        // Property 6: Robots metadata must be present for SEO
        expect(metadata.robots).toBeDefined()
        expect(metadata.robots!.index).toBe(true)
        expect(metadata.robots!.follow).toBe(true)
        expect(metadata.robots!.googleBot).toBeDefined()

        // Property 7: Language metadata must be present in other fields
        expect(metadata.other).toBeDefined()
        expect(metadata.other!['language']).toBe(page.locale)
        expect(metadata.other!['content-language']).toBe(page.locale)

        // Property 8: If image is provided, it should be included in OG and Twitter metadata
        if (page.image) {
          expect(metadata.openGraph!.images).toBeDefined()
          expect(metadata.openGraph!.images).toHaveLength(1)
          expect(metadata.twitter!.card).toBe('summary_large_image')
          expect(metadata.twitter!.images).toBeDefined()
        }
      }),
      { numRuns: 100 }
    )
  })

  /**
   * Property: Structured data must be valid and properly formatted for any locale
   */
  test('generates valid structured data for any locale', () => {
    fc.assert(
      fc.property(localeArbitrary, (locale) => {
        const orgData = generateOrganizationStructuredData(locale)

        // Property 1: Must have required Schema.org fields
        expect(orgData['@context']).toBe('https://schema.org')
        expect(orgData['@type']).toBe('Organization')
        expect(orgData.name).toBeDefined()
        expect(orgData.url).toBeDefined()

        // Property 2: Must have contact information
        expect(orgData.contactPoint).toBeDefined()
        expect(orgData.contactPoint['@type']).toBe('ContactPoint')
        expect(orgData.contactPoint.availableLanguage).toContain('English')

        // Property 3: Must have address information
        expect(orgData.address).toBeDefined()
        expect(orgData.address['@type']).toBe('PostalAddress')

        // Property 4: Alternate name should be localized for non-English locales
        if (locale === 'ar') {
          expect(orgData.alternateName).toBe('فريق الرعاية')
        } else if (locale === 'fr') {
          expect(orgData.alternateName).toBe("L'Équipe de Bien-être")
        }
      }),
      { numRuns: 100 }
    )
  })

  /**
   * Property: WebPage structured data must include language information and alternates
   */
  test('generates WebPage structured data with proper language metadata', () => {
    fc.assert(
      fc.property(
        fc.record({
          name: fc.string({ minLength: 5, maxLength: 100 }),
          description: fc.string({ minLength: 20, maxLength: 200 }),
          path: pathArbitrary
        }),
        localeArbitrary,
        (page, locale) => {
          const webPageData = generateWebPageStructuredData(page, locale)

          // Property 1: Must have required Schema.org WebPage fields
          expect(webPageData['@context']).toBe('https://schema.org')
          expect(webPageData['@type']).toBe('WebPage')
          expect(webPageData.name).toBe(page.name)
          expect(webPageData.description).toBe(page.description)

          // Property 2: Must specify language
          expect(webPageData.inLanguage).toBe(locale)

          // Property 3: URL must be properly formatted with locale
          expect(webPageData.url).toBeDefined()
          expect(webPageData.url).toContain(page.path)
          if (locale !== 'en') {
            expect(webPageData.url).toContain(`/${locale}`)
          }

          // Property 4: Must be part of the website
          expect(webPageData.isPartOf).toBeDefined()
          expect(webPageData.isPartOf['@type']).toBe('WebSite')

          // Property 5: Must have ReadAction for SEO
          expect(webPageData.potentialAction).toBeDefined()
          expect(webPageData.potentialAction['@type']).toBe('ReadAction')
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property: Combined structured data must maintain valid Schema.org format
   */
  test('combines multiple structured data objects correctly', () => {
    fc.assert(
      fc.property(
        localeArbitrary,
        fc.record({
          name: fc.string({ minLength: 5, maxLength: 100 }),
          description: fc.string({ minLength: 20, maxLength: 200 }),
          path: pathArbitrary
        }),
        (locale, page) => {
          const orgData = generateOrganizationStructuredData(locale)
          const webPageData = generateWebPageStructuredData(page, locale)
          const combined = combineStructuredData(orgData, webPageData)

          // Property 1: Combined data must have @context
          expect(combined['@context']).toBe('https://schema.org')

          // Property 2: Multiple objects should be in @graph array
          expect(combined['@graph']).toBeDefined()
          expect(Array.isArray(combined['@graph'])).toBe(true)
          expect(combined['@graph']).toHaveLength(2)

          // Property 3: Each item in @graph should have @type but not @context
          combined['@graph'].forEach((item: any) => {
            expect(item['@type']).toBeDefined()
            expect(item['@context']).toBeUndefined()
          })

          // Property 4: Original data types should be preserved
          const types = combined['@graph'].map((item: any) => item['@type'])
          expect(types).toContain('Organization')
          expect(types).toContain('WebPage')
        }
      ),
      { numRuns: 100 }
    )
  })

  /**
   * Property: Single structured data object should be returned as-is
   */
  test('returns single structured data object without wrapping', () => {
    fc.assert(
      fc.property(localeArbitrary, (locale) => {
        const orgData = generateOrganizationStructuredData(locale)
        const result = combineStructuredData(orgData)

        // Property: Single object should be returned unchanged
        expect(result).toEqual(orgData)
        expect(result['@graph']).toBeUndefined()
      }),
      { numRuns: 100 }
    )
  })
})