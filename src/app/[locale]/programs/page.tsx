import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateMultilingualMetadata } from '@/lib/metadata'
import ProgramsClient from './ProgramsClient'

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'programs' })
  
  return generateMultilingualMetadata({
    title: t('title'),
    description: t('subtitle'),
    path: '/programs',
    locale,
    alternateLocales: ['en', 'ar', 'fr'],
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t('title'),
      description: t('subtitle'),
      mainEntity: {
        '@type': 'ItemList',
        name: 'Community Programs',
        description: t('subtitle'),
        numberOfItems: 4,
        itemListElement: [
          {
            '@type': 'Service',
            position: 1,
            name: t('education_support.title'),
            description: t('education_support.description'),
            serviceType: 'Education Support'
          },
          {
            '@type': 'Service',
            position: 2,
            name: t('safe_housing.title'),
            description: t('safe_housing.description'),
            serviceType: 'Housing Assistance'
          },
          {
            '@type': 'Service',
            position: 3,
            name: t('food_security.title'),
            description: t('food_security.description'),
            serviceType: 'Food Security'
          },
          {
            '@type': 'Service',
            position: 4,
            name: t('healthcare_access.title'),
            description: t('healthcare_access.description'),
            serviceType: 'Healthcare Access'
          }
        ]
      }
    }
  })
}

export default function Programs({
  params: { locale }
}: {
  params: { locale: string }
}) {
  return <ProgramsClient />
}