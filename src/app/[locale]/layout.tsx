import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import '../globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LoadingProgress from '@/components/LoadingProgress'
import PageTransition from '@/components/PageTransition'
import AccessibilityMenu from '@/components/AccessibilityMenu'
import { generateMultilingualMetadata, generateOrganizationStructuredData } from '@/lib/metadata'

const inter = Inter({ subsets: ['latin', 'latin-ext'] })
const locales = ['en', 'ar', 'fr'];

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'hero' })
  
  return generateMultilingualMetadata({
    title: t('title') + ' - The Welfare Team Inc',
    description: t('description'),
    path: '',
    locale,
    alternateLocales: locales,
    structuredData: generateOrganizationStructuredData(locale)
  })
}

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({
  children,
  params: {locale}
}: {
  children: React.ReactNode;
  params: {locale: string};
}) {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <LoadingProgress />
          <Navbar />
          <main id="main-content" className="min-h-screen" role="main">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <Footer />
          <AccessibilityMenu />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}