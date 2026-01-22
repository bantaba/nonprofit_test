'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { Testimonial } from '@/types'
import SocialShare from './SocialShare'
import { generateShareableUrl } from '@/lib/metadata'

interface TestimonialGridProps {
  testimonials: Testimonial[]
}

export default function TestimonialGrid({ testimonials }: TestimonialGridProps) {
  if (testimonials.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No testimonials found for the selected filter.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 * index }}
          className="relative"
        >
          <div className="relative rounded-2xl bg-gray-50 p-8 shadow-sm ring-1 ring-gray-900/5 hover:shadow-md transition-shadow">
            <Quote className="h-8 w-8 text-primary-600 mb-4" />
            
            <div className="mb-6">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating || 5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-900 leading-7">{testimonial.body}</p>
            </div>
            
            <div className="flex items-center gap-4">
              <img
                className="h-12 w-12 rounded-full object-cover"
                src={testimonial.author.imageUrl}
                alt={testimonial.author.name}
              />
              <div>
                <div className="font-semibold text-gray-900">{testimonial.author.name}</div>
                {testimonial.author.role && (
                  <div className="text-sm text-gray-600">{testimonial.author.role}</div>
                )}
                {testimonial.author.location && (
                  <div className="text-sm text-gray-500">{testimonial.author.location}</div>
                )}
              </div>
            </div>
            
            {testimonial.program && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
                  {testimonial.program}
                </span>
              </div>
            )}

            <div className="absolute top-4 right-4 flex items-center gap-2">
              {testimonial.featured && (
                <span className="inline-flex items-center rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-800">
                  Featured
                </span>
              )}
              <SocialShare
                url={generateShareableUrl(`/testimonials/${testimonial.id}`, {
                  utm_campaign: 'testimonial_share',
                  utm_content: testimonial.id
                })}
                title={`${testimonial.author.name}'s Story - The Welfare Team`}
                description={testimonial.body}
                hashtags={['WelfareTeam', 'CommunityImpact', testimonial.program?.replace(/\s+/g, '') || 'Testimonial']}
                size="sm"
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}