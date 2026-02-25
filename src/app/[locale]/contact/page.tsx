import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateMultilingualMetadata, combineStructuredData, generateWebPageStructuredData, generateOrganizationStructuredData } from '@/lib/metadata'
import ContactClient from './ContactClient'

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'contact' })
  
  const structuredData = combineStructuredData(
    generateWebPageStructuredData(
      {
        name: t('title') || 'Contact Us',
        description: t('subtitle') || 'Get in touch with us to learn more about our programs',
        path: '/contact'
      },
      locale
    ),
    generateOrganizationStructuredData(locale),
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: t('title') || 'Contact Us',
      description: t('subtitle') || 'Get in touch with us to learn more about our programs or to get involved'
    }
  )
  
  return generateMultilingualMetadata({
    title: t('title') || 'Contact Us',
    description: t('subtitle') || 'Get in touch with us to learn more about our programs or to get involved. Our enhanced contact form will help us better understand your needs.',
    path: '/contact',
    locale,
    alternateLocales: ['en', 'ar', 'fr'],
    structuredData
  })
}

export default function Contact({
  params: { locale }
}: {
  params: { locale: string }
}) {
  return <ContactClient />
}