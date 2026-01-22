'use client'

import { motion } from 'framer-motion'
import { Star, Quote, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SocialShare from '@/components/SocialShare'
import { generateShareableUrl } from '@/lib/metadata'
import { Testimonial } from '@/types'

// This would typically come from a database or API
const testimonials: Testimonial[] = [
  {
    id: '1',
    body: "The Welfare Team's education program completely changed my life. I was struggling in school and didn't think college was possible for someone like me. Their tutoring program helped me improve my grades, and their scholarship made my dream of higher education a reality. I'm now in my third year of college studying social work, and I plan to give back to my community just like they did for me.",
    author: {
      name: 'Sarah Johnson',
      handle: 'sarahj',
      role: 'College Student',
      location: 'Chicago, IL',
      imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Education Support',
    rating: 5,
    featured: true,
    date: '2024-01-15'
  },
  // Add other testimonials here...
]

interface TestimonialPageProps {
  params: {
    id: string
  }
}

export default function TestimonialPage({ params }: TestimonialPageProps) {
  const testimonial = testimonials.find(t => t.id === params.id)

  if (!testimonial) {
    notFound()
  }

  const shareUrl = generateShareableUrl(`/testimonials/${testimonial.id}`, {
    utm_campaign: 'testimonial_share',
    utm_content: testimonial.id
  })

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        {/* Back Navigation */}
        <Link
          href="/testimonials"
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-500 mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Testimonials
        </Link>

        {/* Testimonial Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8 lg:p-12"
        >
          <div className="text-center mb-8">
            <Quote className="h-16 w-16 text-primary-600 mx-auto mb-6" />
            
            <blockquote className="text-2xl lg:text-3xl font-medium text-gray-900 mb-8 leading-relaxed">
              "{testimonial.body}"
            </blockquote>
            
            <div className="flex justify-center mb-6">
              {[...Array(testimonial.rating || 5)].map((_, i) => (
                <Star key={i} className="h-8 w-8 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>

          {/* Author Information */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
            <img
              className="h-24 w-24 rounded-full object-cover"
              src={testimonial.author.imageUrl}
              alt={testimonial.author.name}
            />
            <div className="text-center sm:text-left">
              <div className="font-bold text-gray-900 text-xl mb-1">
                {testimonial.author.name}
              </div>
              {testimonial.author.role && (
                <div className="text-gray-600 mb-1">{testimonial.author.role}</div>
              )}
              {testimonial.author.location && (
                <div className="text-gray-500">{testimonial.author.location}</div>
              )}
            </div>
          </div>

          {/* Program Badge */}
          {testimonial.program && (
            <div className="text-center mb-8">
              <span className="inline-flex items-center rounded-full bg-primary-100 px-6 py-3 text-base font-medium text-primary-800">
                {testimonial.program}
              </span>
            </div>
          )}

          {/* Social Sharing */}
          <div className="text-center">
            <p className="text-gray-600 mb-4">Share this inspiring story:</p>
            <div className="flex justify-center">
              <SocialShare
                url={shareUrl}
                title={`${testimonial.author.name}'s Story - The Welfare Team`}
                description={testimonial.body}
                hashtags={['WelfareTeam', 'CommunityImpact', testimonial.program?.replace(/\s+/g, '') || 'Testimonial']}
                size="lg"
              />
            </div>
          </div>
        </motion.article>

        {/* Related Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            More Stories from Our Community
          </h2>
          <div className="text-center">
            <Link
              href="/testimonials"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              View All Testimonials
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}