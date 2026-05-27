import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LoadingProgress from '@/components/LoadingProgress'
import PageTransition from '@/components/PageTransition'
import AccessibilityMenu from '@/components/AccessibilityMenu'

const inter = Inter({ subsets: ['latin', 'latin-ext'] })

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
  ),
  title: 'The Welfare Team Inc',
  description: 'Making a difference in communities through innovative programs and sustainable initiatives.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LoadingProgress />
        <Navbar />
        <main id="main-content" className="min-h-screen" role="main">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Footer />
        <AccessibilityMenu />
      </body>
    </html>
  )
}
