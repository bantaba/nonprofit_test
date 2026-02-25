'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { Testimonial } from '@/types'
import SocialShare from './SocialShare'
import { generateShareableUrl } from '@/lib/metadata'

interface TestimonialCarouselProps {
  testimonials: Testimonial[]
}

export default function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  if (testimonials.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No testimonials found for the selected filter.</p>
      </div>
    )
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 p-8 lg:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <Quote className="h-12 w-12 text-primary-600 mx-auto mb-6" />
            
            <blockquote className="text-xl lg:text-2xl font-medium text-gray-900 mb-8 max-w-4xl mx-auto">
              "{currentTestimonial.body}"
            </blockquote>
            
            <div className="flex justify-center mb-4">
              {[...Array(currentTestimonial.rating || 5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            
            <div className="flex items-center justify-center gap-4">
              <img
                className="h-16 w-16 rounded-full object-cover"
                src={currentTestimonial.author.imageUrl}
                alt={`${currentTestimonial.author.name} profile`}
                data-testid={`testimonial-author-${currentTestimonial.id}`}
              />
              <div className="text-left">
                <div className="font-semibold text-gray-900 text-lg">
                  {currentTestimonial.author.name}
                </div>
                {currentTestimonial.author.role && (
                  <div className="text-gray-600">{currentTestimonial.author.role}</div>
                )}
                {currentTestimonial.author.location && (
                  <div className="text-sm text-gray-500">{currentTestimonial.author.location}</div>
                )}
              </div>
            </div>
            
            <div className="mt-6 flex items-center justify-center gap-4">
              {currentTestimonial.program && (
                <span className="inline-flex items-center rounded-full bg-primary-100 px-4 py-2 text-sm font-medium text-primary-800">
                  {currentTestimonial.program}
                </span>
              )}
              <SocialShare
                url={generateShareableUrl(`/testimonials/${currentTestimonial.id}`, {
                  utm_campaign: 'testimonial_share',
                  utm_content: currentTestimonial.id
                })}
                title={`${currentTestimonial.author.name}'s Story - The Welfare Team`}
                description={currentTestimonial.body}
                hashtags={['WelfareTeam', 'CommunityImpact', currentTestimonial.program?.replace(/\s+/g, '') || 'Testimonial']}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      {testimonials.length > 1 && (
        <>
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6 text-gray-600" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6 text-gray-600" />
          </button>
        </>
      )}

      {/* Indicators */}
      {testimonials.length > 1 && (
        <div className="flex justify-center mt-8 gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex ? 'bg-primary-600' : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}