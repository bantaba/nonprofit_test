'use client'

import { motion } from 'framer-motion'
import { Star, ArrowRight } from 'lucide-react'
import { Button, Container } from '@/components/ui'
import { animationVariants } from '@/lib/utils'
import { BaseComponentProps, Testimonial } from '@/types'

const defaultTestimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    body: 'The Welfare Team changed my life. Their education program helped me get my degree and find a stable job.',
    author: {
      name: 'Sarah Johnson',
      handle: 'sarahj',
      imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    rating: 5,
    program: 'Education Support'
  },
  {
    id: 'testimonial-2',
    body: 'Thanks to their housing assistance program, my family finally has a safe place to call home.',
    author: {
      name: 'Michael Chen',
      handle: 'mchen',
      imageUrl: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    rating: 5,
    program: 'Housing Assistance'
  },
  {
    id: 'testimonial-3',
    body: 'The food security program ensured my children never went to bed hungry. I am forever grateful.',
    author: {
      name: 'Maria Rodriguez',
      handle: 'mrodriguez',
      imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    rating: 5,
    program: 'Food Security'
  },
];

interface TestimonialsPreviewProps extends BaseComponentProps {
  title?: string;
  subtitle?: string;
  testimonials?: Testimonial[];
  showReadMoreButton?: boolean;
}

/**
 * Testimonials preview section with customizable content and testimonial list
 */
export default function TestimonialsPreview({
  title = "Testimonials",
  subtitle = "Stories of Impact",
  testimonials = defaultTestimonials,
  showReadMoreButton = true,
  className
}: TestimonialsPreviewProps) {
  return (
    <Container className={className}>
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-lg font-semibold leading-8 tracking-tight text-primary-600">{title}</h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          {subtitle}
        </p>
      </div>
      
      <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
        <div className="-mt-8 sm:-mx-4 sm:columns-1 sm:text-[0] lg:columns-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="pt-8 sm:inline-block sm:w-full sm:px-4"
            >
              <figure className="rounded-2xl bg-gray-50 p-8 text-sm leading-6">
                <blockquote className="text-gray-900">
                  <p>"{testimonial.body}"</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-x-4">
                  <img
                    className="h-10 w-10 rounded-full bg-gray-50"
                    src={testimonial.author.imageUrl}
                    alt={`${testimonial.author.name} profile picture`}
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.author.name}</div>
                    <div className="text-gray-600">
                      {testimonial.program ? testimonial.program : `@${testimonial.author.handle}`}
                    </div>
                  </div>
                </figcaption>
                <div className="mt-4 flex gap-x-1">
                  {[...Array(testimonial.rating || 5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </figure>
            </motion.div>
          ))}
        </div>
      </div>
      
      {showReadMoreButton && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button
            href="/testimonials"
            variant="ghost"
            className="text-primary-600 hover:text-primary-500"
          >
            Read more testimonials <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      )}
    </Container>
  )
}