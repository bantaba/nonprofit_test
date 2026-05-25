import { redirect } from 'next/navigation'
import { headers } from 'next/headers'

const locales = ['en', 'ar', 'fr'] as const
type Locale = typeof locales[number]

function detectLocale(): Locale {
  const headersList = headers()
  const acceptLanguage = headersList.get('accept-language') || ''

  // Parse Accept-Language header, e.g. "ar,en-US;q=0.9,en;q=0.8"
  const preferred = acceptLanguage
    .split(',')
    .map((part) => part.split(';')[0].trim().slice(0, 2).toLowerCase())

  for (const lang of preferred) {
    if (locales.includes(lang as Locale)) {
      return lang as Locale
    }
  }

  return 'en'
}

export default function RootPage() {
  const locale = detectLocale()
  redirect(`/${locale}`)
}
