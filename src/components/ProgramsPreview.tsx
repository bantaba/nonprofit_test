'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { GraduationCap, Home, Utensils, Heart, ArrowRight } from 'lucide-react'

const programs = [
  {
    name: 'Education Support',
    description: 'Providing educational resources and scholarships to underserved communities.',
    icon: GraduationCap,
    color: 'bg-blue-500',
  },
  {
    name: 'Housing Assistance',
    description: 'Helping families find safe, affordable housing solutions.',
    icon: Home,
    color: 'bg-green-500',
  },
  {
    name: 'Food Security',
    description: 'Ensuring access to nutritious meals for those in need.',
    icon: Utensils,
    color: 'bg-orange-500',
  },
  {
    name: 'Healthcare Access',
    description: 'Connecting communities with essential healthcare services.',
    icon: Heart,
    color: 'bg-red-500',
  },
]

export default function ProgramsPreview() {
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Our Programs
        </h2>
        <p className="mt-4 text-lg leading-8 text-gray-600">
          We focus on four key areas to create sustainable impact in communities.
        </p>
      </div>
      
      <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
          {programs.map((program, index) => (
            <motion.div
              key={program.name}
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
                  <Link
                    href="/programs"
                    className="text-sm font-semibold leading-6 text-primary-600 hover:text-primary-500 flex items-center gap-1"
                  >
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Link>
                </p>
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-16 text-center"
      >
        <Link
          href="/programs"
          className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition-colors"
        >
          View All Programs
        </Link>
      </motion.div>
    </div>
  )
}