import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateMultilingualMetadata } from '@/lib/metadata'
import AboutClient from './AboutClient'

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'about' })
  
  return generateMultilingualMetadata({
    title: t('title'),
    description: t('subtitle'),
    path: '/about',
    locale,
    alternateLocales: ['en', 'ar', 'fr'],
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: t('title'),
      description: t('subtitle'),
      mainEntity: {
        '@type': 'Organization',
        name: 'The Welfare Team Inc',
        description: t('subtitle'),
        foundingDate: '2020',
        numberOfEmployees: '50-100',
        knowsAbout: [
          'Community Development',
          'Education Support',
          'Housing Assistance',
          'Food Security',
          'Healthcare Access'
        ]
      }
    }
  })
}

export default function About({
  params: { locale }
}: {
  params: { locale: string }
}) {
  return <AboutClient />
}