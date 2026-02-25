'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Heart } from 'lucide-react'
import { Button } from '@/components/ui'
import { QuickContact } from '@/components/ContactInfo'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import { BaseComponentProps, NavigationItem } from '@/types'

interface NavbarProps extends BaseComponentProps {
  navigation?: NavigationItem[];
  logo?: {
    text: string;
    href: string;
    icon?: React.ComponentType<{ className?: string }>;
  };
  ctaButton?: {
    text: string;
    href: string;
  };
}

/**
 * Navigation bar component with responsive mobile menu and internationalization support
 */
export default function Navbar({
  logo = {
    text: "The Welfare Team",
    href: "/",
    icon: Heart
  },
  className
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const locale = useLocale()
  const t = useTranslations('navigation')
  const tCommon = useTranslations('common')

  // Create navigation items with translations
  const navigation: NavigationItem[] = [
    { name: t('home'), href: `/${locale === 'en' ? '' : locale}` },
    { name: t('about'), href: `/${locale === 'en' ? '' : locale}${locale === 'en' ? '' : '/'}about` },
    { name: t('programs'), href: `/${locale === 'en' ? '' : locale}${locale === 'en' ? '' : '/'}programs` },
    { name: t('announcements'), href: `/${locale === 'en' ? '' : locale}${locale === 'en' ? '' : '/'}announcements` },
    { name: t('testimonials'), href: `/${locale === 'en' ? '' : locale}${locale === 'en' ? '' : '/'}testimonials` },
    { name: t('contact'), href: `/${locale === 'en' ? '' : locale}${locale === 'en' ? '' : '/'}contact` },
  ];

  const ctaButton = {
    text: tCommon('get_involved') || 'Get Involved',
    href: `/${locale === 'en' ? '' : locale}${locale === 'en' ? '' : '/'}contact`
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50" role="banner">
      <a href="#main-content" className="skip-to-main">
        {tCommon('skip_to_main') || 'Skip to main content'}
      </a>
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Main navigation">
        <div className="flex lg:flex-1">
          <Link 
            href={logo.href} 
            className="-m-1.5 p-1.5 flex items-center space-x-2"
            aria-label={`${logo.text} - Home`}
          >
            {logo.icon && <logo.icon className="h-8 w-8 text-primary-600" aria-hidden="true" />}
            <span className="text-xl font-bold text-gray-900">{logo.text}</span>
          </Link>
        </div>
        
        <div className="flex lg:hidden items-center space-x-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => setMobileMenuOpen(true)}
            aria-label={tCommon('open_menu') || 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="sr-only">{tCommon('menu')}</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        
        <div className="hidden lg:flex lg:gap-x-12" role="navigation" aria-label="Primary navigation">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (item.href === `/${locale === 'en' ? '' : locale}` && pathname === `/${locale}`)
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative text-sm font-semibold leading-6 transition-colors duration-200 ${
                  isActive 
                    ? 'text-blue-600' 
                    : 'text-gray-900 hover:text-blue-600'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    aria-hidden="true"
                  />
                )}
              </Link>
            )
          })}
        </div>
        
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:space-x-6">
          <LanguageSwitcher />
          <QuickContact 
            phone="(555) 123-4567" 
            email="info@thewelfareteaminc.org"
            className="mr-4"
          />
          <Button href={ctaButton.href} variant="primary">
            {ctaButton.text}
          </Button>
        </div>
      </nav>
      
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
          >
            <div className="fixed inset-0 z-50" aria-hidden="true"></div>
            <motion.div
              id="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10"
            >
              <div className="flex items-center justify-between">
                <Link 
                  href={logo.href} 
                  className="-m-1.5 p-1.5 flex items-center space-x-2"
                  aria-label={`${logo.text} - Home`}
                >
                  {logo.icon && <logo.icon className="h-8 w-8 text-primary-600" aria-hidden="true" />}
                  <span className="text-xl font-bold text-gray-900">{logo.text}</span>
                </Link>
                <button
                  type="button"
                  className="-m-2.5 rounded-md p-2.5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={tCommon('close_menu') || 'Close menu'}
                >
                  <span className="sr-only">{tCommon('close')}</span>
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-6 flow-root">
                <div className="-my-6 divide-y divide-gray-500/10">
                  <nav className="space-y-2 py-6" aria-label="Mobile navigation">
                    <h2 id="mobile-menu-title" className="sr-only">Main navigation</h2>
                    {navigation.map((item) => {
                      const isActive = pathname === item.href || (item.href === `/${locale === 'en' ? '' : locale}` && pathname === `/${locale}`)
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 transition-colors duration-200 ${
                            isActive 
                              ? 'text-blue-600 bg-blue-50' 
                              : 'text-gray-900 hover:bg-gray-50'
                          }`}
                          onClick={() => setMobileMenuOpen(false)}
                          aria-current={isActive ? 'page' : undefined}
                        >
                          {item.name}
                        </Link>
                      )
                    })}
                  </nav>
                  <div className="py-6">
                    <Link
                      href={ctaButton.href}
                      className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {ctaButton.text}
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}