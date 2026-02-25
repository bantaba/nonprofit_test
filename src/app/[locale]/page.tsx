'use client'

import dynamic from 'next/dynamic'
import Hero from '@/components/Hero'
import { motion } from 'framer-motion'

// Lazy load non-critical components with dynamic imports
const ProgramsPreview = dynamic(() => import('@/components/ProgramsPreview'), {
  loading: () => <div className="py-20 bg-gray-50 animate-pulse"><div className="h-96 bg-gray-200 rounded-lg mx-auto max-w-7xl" /></div>,
  ssr: true
})

const TestimonialsPreview = dynamic(() => import('@/components/TestimonialsPreview'), {
  loading: () => <div className="py-20 animate-pulse"><div className="h-96 bg-gray-200 rounded-lg mx-auto max-w-7xl" /></div>,
  ssr: true
})

const CTA = dynamic(() => import('@/components/CTA'), {
  loading: () => <div className="py-12 animate-pulse"><div className="h-48 bg-gray-200 rounded-lg mx-auto max-w-7xl" /></div>,
  ssr: true
})

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-20 bg-gray-50"
      >
        <ProgramsPreview />
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <TestimonialsPreview />
      </motion.section>

      <CTA />
    </div>
  )
}