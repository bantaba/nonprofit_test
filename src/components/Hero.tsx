'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Users, Heart, Target } from 'lucide-react'
import { Button, Container } from '@/components/ui'
import { animationVariants } from '@/lib/utils'
import { BaseComponentProps, StatItem } from '@/types'

interface HeroProps extends BaseComponentProps {
  title?: string;
  subtitle?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  stats?: StatItem[];
}

const defaultStats: StatItem[] = [
  {
    label: 'People Helped',
    value: '10,000+',
    icon: Users,
    description: 'Individuals and families supported'
  },
  {
    label: 'Active Programs',
    value: '25+',
    icon: Heart,
    description: 'Ongoing community initiatives'
  },
  {
    label: 'Communities Served',
    value: '50+',
    icon: Target,
    description: 'Local and international locations'
  }
];

/**
 * Hero section component with customizable content and statistics
 */
export default function Hero({
  title = "Making a Difference in",
  subtitle = "Communities",
  description = "The Welfare Team Inc is dedicated to improving lives through innovative programs, community outreach, and sustainable initiatives that create lasting positive impact.",
  primaryButtonText = "Explore Programs",
  primaryButtonHref = "/programs",
  secondaryButtonText = "Learn more",
  secondaryButtonHref = "/about",
  stats = defaultStats,
  className
}: HeroProps) {
  return (
    <div className="relative isolate px-6 pt-14 lg:px-8">
      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
      
      <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
        <div className="text-center">
          <motion.h1
            {...animationVariants.fadeInUp}
            className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl"
          >
            {title}{' '}
            <span className="text-primary-600">{subtitle}</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg leading-8 text-gray-600"
          >
            {description}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex items-center justify-center gap-x-6"
          >
            <Button href={primaryButtonHref} variant="primary">
              {primaryButtonText}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={secondaryButtonHref} variant="ghost">
              {secondaryButtonText} <span aria-hidden="true">→</span>
            </Button>
          </motion.div>
        </div>
      </div>
      
      {/* Stats Section */}
      <Container className="pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto max-w-2xl lg:max-w-none"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Our Impact
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Together, we're creating meaningful change in communities worldwide.
            </p>
          </div>
          <dl className="mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat, index) => (
              <div key={stat.label} className="flex flex-col bg-gray-400/5 p-8">
                <dt className="text-sm font-semibold leading-6 text-gray-600 flex items-center justify-center gap-2">
                  {stat.icon && <stat.icon className="h-5 w-5 text-primary-600" />}
                  {stat.label}
                </dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-gray-900">
                  {stat.value}
                </dd>
                {stat.description && (
                  <p className="mt-2 text-xs text-gray-500">{stat.description}</p>
                )}
              </div>
            ))}
          </dl>
        </motion.div>
      </Container>
      
      <div
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
    </div>
  )
}