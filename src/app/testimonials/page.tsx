'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import Breadcrumb from '@/components/Breadcrumb'

const testimonials = [
  {
    id: 1,
    content: "The Welfare Team's education program completely changed my life. I was struggling in school and didn't think college was possible for someone like me. Their tutoring program helped me improve my grades, and their scholarship made my dream of higher education a reality. I'm now in my third year of college studying social work, and I plan to give back to my community just like they did for me.",
    author: {
      name: 'Sarah Johnson',
      role: 'College Student',
      location: 'Chicago, IL',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Education Support',
    rating: 5,
  },
  {
    id: 2,
    content: "When my family lost our home, we didn't know where to turn. The Welfare Team's housing program not only helped us find a safe place to live but also provided ongoing support to help us get back on our feet. The case workers were compassionate and understanding, treating us with dignity during our most difficult time. We now have a stable home and my children are thriving in school.",
    author: {
      name: 'Michael Chen',
      role: 'Father of Two',
      location: 'Los Angeles, CA',
      image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Housing Assistance',
    rating: 5,
  },
  {
    id: 3,
    content: "As a single mother working two jobs, I was struggling to put food on the table for my children. The food security program was a lifeline for our family. Not only did they provide nutritious meals, but they also taught me about budgeting and nutrition. The staff never made me feel ashamed for needing help – they made me feel supported and empowered. My children never went to bed hungry, and that means everything to me.",
    author: {
      name: 'Maria Rodriguez',
      role: 'Single Mother',
      location: 'Phoenix, AZ',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Food Security',
    rating: 5,
  },
  {
    id: 4,
    content: "The mobile health clinic came to our rural community when we had no other options for healthcare. The medical team was professional and caring, providing essential services that we couldn't access otherwise. They helped me manage my diabetes and connected me with resources for ongoing care. Having healthcare come to us made all the difference in maintaining my health and quality of life.",
    author: {
      name: 'Robert Williams',
      role: 'Retired Veteran',
      location: 'Rural Montana',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Healthcare Access',
    rating: 5,
  },
  {
    id: 5,
    content: "I started volunteering with The Welfare Team five years ago, and it has been one of the most rewarding experiences of my life. Seeing the direct impact we make in people's lives is incredible. The organization is well-run, transparent, and truly committed to making a difference. Every dollar donated and every hour volunteered goes directly to helping those in need. I'm proud to be part of this amazing team.",
    author: {
      name: 'Jennifer Lee',
      role: 'Volunteer Coordinator',
      location: 'Seattle, WA',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Volunteer Program',
    rating: 5,
  },
  {
    id: 6,
    content: "The Welfare Team helped my elderly mother when she was struggling to afford her medications. Their healthcare access program connected her with resources and assistance that made her treatments affordable. The staff was patient and kind, taking the time to explain all the options available. Thanks to their help, my mother is healthy and able to live independently. We are forever grateful for their compassion and support.",
    author: {
      name: 'David Thompson',
      role: 'Caregiver',
      location: 'Miami, FL',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    program: 'Healthcare Access',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-8">
        <Breadcrumb />
      </div>
      
      {/* Hero section */}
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
              These testimonials showcase the meaningful impact we create together.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Testimonials section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
        <div className="grid gap-8 lg:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="relative"
            >
              <div className="relative rounded-2xl bg-gray-50 p-8 shadow-sm ring-1 ring-gray-900/5">
                <Quote className="h-8 w-8 text-primary-600 mb-4" />
                
                <div className="mb-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-900 leading-7">{testimonial.content}</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <img
                    className="h-12 w-12 rounded-full object-cover"
                    src={testimonial.author.image}
                    alt={testimonial.author.name}
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.author.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.author.role}</div>
                    <div className="text-sm text-gray-500">{testimonial.author.location}</div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
                    {testimonial.program}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 bg-primary-600 rounded-2xl p-8 lg:p-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              What Our Community Says
            </h2>
            <p className="text-primary-200 text-lg">
              The numbers speak for themselves – our programs create real, lasting impact.
            </p>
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

        {/* CTA section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">
            Share Your Story
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Have you been impacted by our programs? We'd love to hear from you and share 
            your story to inspire others in our community.
          </p>
          <a
            href="/contact"
            className="rounded-md bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            Share Your Story
          </a>
        </motion.div>
      </div>
    </div>
  )
}