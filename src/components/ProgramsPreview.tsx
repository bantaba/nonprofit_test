'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Home, Utensils, Heart, ArrowRight } from 'lucide-react'
import { Button, Container } from '@/components/ui'
import { animationVariants } from '@/lib/utils'
import { BaseComponentProps, Program } from '@/types'

const defaultPrograms: Program[] = [
  {
    id: 'education-support',
    name: 'Education Support',
    description: 'Providing educational resources and scholarships to underserved communities.',
    icon: GraduationCap,
    color: 'bg-blue-500',
    category: 'education'
  },
  {
    id: 'housing-assistance',
    name: 'Housing Assistance',
    description: 'Helping families find safe, affordable housing solutions.',
    icon: Home,
    color: 'bg-green-500',
    category: 'housing'
  },
  {
    id: 'food-security',
    name: 'Food Security',
    description: 'Ensuring access to nutritious meals for those in need.',
    icon: Utensils,
    color: 'bg-orange-500',
    category: 'food'
  },
  {
    id: 'healthcare-access',
    name: 'Healthcare Access',
    description: 'Connecting communities with essential healthcare services.',
    icon: Heart,
    color: 'bg-red-500',
    category: 'healthcare'
  },
];

interface ProgramsPreviewProps extends BaseComponentProps {
  title?: string;
  description?: string;
  programs?: Program[];
  showViewAllButton?: boolean;
}

/**
 * Programs preview section with customizable content and program list
 */
export default function ProgramsPreview({
  title = "Our Programs",
  description = "We focus on four key areas to create sustainable impact in communities.",
  programs = defaultPrograms,
  showViewAllButton = true,
  className
}: ProgramsPreviewProps) {
  return (
    <Container className={className}>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-lg leading-8 text-gray-600">
          {description}
        </p>
      </div>
      
      <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col"
            >
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${program.color}`}>
                  <program.icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                {program.name}
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">{program.description}</p>
                <p className="mt-6">
                  <Button
                    href="/programs"
                    variant="ghost"
                    size="sm"
                    className="justify-start p-0 h-auto text-primary-600 hover:text-primary-500"
                  >
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Button>
                </p>
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
      
      {showViewAllButton && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button href="/programs" variant="primary">
            View All Programs
          </Button>
        </motion.div>
      )}
    </Container>
  )
}