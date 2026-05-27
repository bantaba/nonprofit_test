'use client'

import { useState, useMemo } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import Breadcrumb from '@/components/Breadcrumb'
import TestimonialFilter from '@/components/TestimonialFilter'
import { Testimonial } from '@/types'

const TestimonialGrid = dynamic(() => import('@/components/TestimonialGrid'), {
  loading: () => <div className="animate-pulse grid grid-cols-1 gap-8 lg:grid-cols-2"><div className="h-64 bg-gray-200 rounded-lg" /><div className="h-64 bg-gray-200 rounded-lg" /></div>,
  ssr: true
})

const TestimonialCarousel = dynamic(() => import('@/components/TestimonialCarousel'), {
  loading: () => <div className="animate-pulse h-96 bg-gray-200 rounded-lg" />,
  ssr: true
})

const TestimonialSubmissionForm = dynamic(() => import('@/components/TestimonialSubmissionForm'), {
  loading: () => <div className="animate-pulse h-96 bg-gray-200 rounded-lg" />,
  ssr: false
})

const testimonials: Testimonial[] = [
  {
    id: '1',
    body: "The Welfare Team's education program completely changed my life. I was struggling in school and didn't think college was possible for someone like me. Their tutoring program helped me improve my grades, and their scholarship made my dream of higher education a reality.",
    author: {
      name: 'Sarah Johnson',
      handle: 'sarahj',
      role: 'College Student',
      location: 'Chicago, IL',
      imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Education Support',
    rating: 5,
    featured: true,
    date: '2024-01-15'
  },
  {
    id: '2',
    body: "When my family lost our home, we didn't know where to turn. The Welfare Team's housing program not only helped us find a safe place to live but also provided ongoing support to help us get back on our feet.",
    author: {
      name: 'Michael Chen',
      handle: 'mchen',
      role: 'Father of Two',
      location: 'Los Angeles, CA',
      imageUrl: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Housing Assistance',
    rating: 5,
    date: '2024-02-03'
  },
  {
    id: '3',
    body: "As a single mother working two jobs, I was struggling to put food on the table for my children. The food security program was a lifeline for our family.",
    author: {
      name: 'Maria Rodriguez',
      handle: 'mrodriguez',
      role: 'Single Mother',
      location: 'Phoenix, AZ',
      imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Food Security',
    rating: 5,
    featured: true,
    date: '2024-01-28'
  },
  {
    id: '4',
    body: "The mobile health clinic came to our rural community when we had no other options for healthcare. The medical team was professional and caring, providing essential services that we couldn't access otherwise.",
    author: {
      name: 'Robert Williams',
      handle: 'rwilliams',
      role: 'Retired Veteran',
      location: 'Rural Montana',
      imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Healthcare Access',
    rating: 5,
    date: '2024-02-10'
  },
  {
    id: '5',
    body: "I started volunteering with The Welfare Team five years ago, and it has been one of the most rewarding experiences of my life. Seeing the direct impact we make in people's lives is incredible.",
    author: {
      name: 'Jennifer Lee',
      handle: 'jlee',
      role: 'Volunteer Coordinator',
      location: 'Seattle, WA',
      imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Volunteer Program',
    rating: 5,
    date: '2024-01-20'
  },
]

export default function TestimonialsClient() {
  const [selectedProgram, setSelectedProgram] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid')

  const programs = useMemo(() => {
    const programsSet = new Set(testimonials.map(t => t.program).filter(Boolean))
    return Array.from(programsSet) as string[]
  }, [])

  const filteredTestimonials = useMemo(() => {
    if (!selectedProgram) return testimonials
    return testimonials.filter(t => t.program === selectedProgram)
  }, [selectedProgram])

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-8">
        <Breadcrumb />
      </div>

      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl"
            >
              Stories of Impact
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg leading-8 text-gray-600"
            >
              Real stories from real people whose lives have been touched by our programs.
            </motion.p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
        <TestimonialFilter
          programs={programs}
          selectedProgram={selectedProgram}
          onProgramChange={setSelectedProgram}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {viewMode === 'grid' ? (
          <TestimonialGrid testimonials={filteredTestimonials} />
        ) : (
          <TestimonialCarousel testimonials={filteredTestimonials} />
        )}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 bg-primary-600 rounded-2xl p-8 lg:p-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">What Our Community Says</h2>
            <p className="text-primary-200 text-lg">The numbers speak for themselves.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-primary-200">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">10,000+</div>
              <div className="text-primary-200">Lives Impacted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
              <div className="text-primary-200">Average Rating</div>
            </div>
          </div>
        </motion.div>

        <div className="mt-24">
          <TestimonialSubmissionForm />
        </div>
      </div>
    </div>
  )
}
