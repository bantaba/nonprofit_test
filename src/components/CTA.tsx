'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button, Section, Container } from '@/components/ui'
import { animationVariants } from '@/lib/utils'
import { BaseComponentProps } from '@/types'

interface CTAProps extends BaseComponentProps {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

/**
 * Call-to-Action component with customizable content and actions
 */
export default function CTA({
  title = "Ready to Make a Difference?",
  description = "Join us in creating positive change in communities around the world. Every contribution, big or small, makes a meaningful impact.",
  primaryButtonText = "Get Involved",
  primaryButtonHref = "/contact",
  secondaryButtonText = "Learn more",
  secondaryButtonHref = "/programs",
  className
}: CTAProps) {
  return (
    <Section background="primary" className={className}>
      <div className="mx-auto max-w-2xl text-center">
        <motion.h2
          {...animationVariants.fadeInUp}
          viewport={{ once: true }}
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          {title}
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-200"
        >
          {description}
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10 flex items-center justify-center gap-x-6"
        >
          <Button
            href={primaryButtonHref}
            variant="secondary"
            className="bg-white text-primary-600 hover:bg-gray-100 focus-visible:outline-white"
          >
            {primaryButtonText}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            href={secondaryButtonHref}
            variant="ghost"
            className="text-white hover:text-primary-200 hover:bg-transparent"
          >
            {secondaryButtonText} <span aria-hidden="true">→</span>
          </Button>
        </motion.div>
      </div>
    </Section>
  )
}