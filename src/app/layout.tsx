import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LoadingProgress from '@/components/LoadingProgress'
import PageTransition from '@/components/PageTransition'
import { generateOpenGraphMetadata, generateTwitterCardMetadata } from '@/lib/metadata'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'The Welfare Team Inc - Making a Difference',
  description: 'The Welfare Team Inc is dedicated to improving communities through innovative programs and initiatives.',
  keywords: 'welfare, community, programs, social impact, nonprofit',
  openGraph: generateOpenGraphMetadata({
    title: 'The Welfare Team Inc - Making a Difference',
    description: 'The Welfare Team Inc is dedicated to improving communities through innovative programs and initiatives.',
    url: process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org',
    type: 'website'
  }),
  twitter: generateTwitterCardMetadata({
    card: 'summary_large_image',
    title: 'The Welfare Team Inc - Making a Difference',
    description: 'The Welfare Team Inc is dedicated to improving communities through innovative programs and initiatives.'
  })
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
        <main className="min-h-screen">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  )
}