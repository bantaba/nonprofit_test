import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateMultilingualMetadata, combineStructuredData, generateWebPageStructuredData, generateOrganizationStructuredData } from '@/lib/metadata'
import TestimonialsClient from './TestimonialsClient'

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'testimonials' })
  
  const structuredData = combineStructuredData(
    generateWebPageStructuredData(
      {
        name: t('title') || 'Stories of Impact',
        description: t('subtitle') || 'Real stories from real people whose lives have been touched by our programs',
        path: '/testimonials'
      },
      locale
    ),
    generateOrganizationStructuredData(locale),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t('title') || 'Stories of Impact',
      description: t('subtitle') || 'Real stories from real people whose lives have been touched by our programs',
      mainEntity: {
        '@type': 'ItemList',
        name: 'Client Testimonials',
        description: 'Testimonials from people who have benefited from The Welfare Team programs',
        itemListElement: []
      }
    }
  )
  
  return generateMultilingualMetadata({
    title: t('title') || 'Stories of Impact',
    description: t('subtitle') || 'Real stories from real people whose lives have been touched by our programs. These testimonials showcase the meaningful impact we create together.',
    path: '/testimonials',
    locale,
    alternateLocales: ['en', 'ar', 'fr'],
    structuredData
  })
}

export default function Testimonials({
  params: { locale }
}: {
  params: { locale: string }
}) {
  return <TestimonialsClient />
}