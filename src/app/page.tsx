'use client'

import Hero from '@/components/Hero'
import ProgramsPreview from '@/components/ProgramsPreview'
import TestimonialsPreview from '@/components/TestimonialsPreview'
import CTA from '@/components/CTA'
import { motion } from 'framer-motion'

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