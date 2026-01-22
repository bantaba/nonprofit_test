'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Home, Utensils, Heart, Users, Calendar, MapPin } from 'lucide-react'
import Breadcrumb from '@/components/Breadcrumb'
import RelatedContent from '@/components/RelatedContent'
import SocialShare from '@/components/SocialShare'
import ImpactMetrics from '@/components/ImpactMetrics'
import ProgramOutcomes from '@/components/ProgramOutcomes'
import CaseStudies from '@/components/CaseStudies'
import { generateShareableUrl } from '@/lib/metadata'

const programs = [
  {
    id: 1,
    name: 'Education Support Initiative',
    description: 'Comprehensive educational support including scholarships, tutoring, and school supplies for underserved students.',
    icon: GraduationCap,
    color: 'bg-blue-500',
    participants: '2,500+ students',
    duration: 'Year-round',
    locations: '15 schools',
    features: [
      'Scholarship programs',
      'After-school tutoring',
      'School supply distribution',
      'Mentorship programs',
    ],
  },
  {
    id: 2,
    name: 'Safe Housing Program',
    description: 'Helping families find and maintain safe, affordable housing through assistance programs and support services.',
    icon: Home,
    color: 'bg-green-500',
    participants: '800+ families',
    duration: 'Ongoing',
    locations: '12 communities',
    features: [
      'Rental assistance',
      'Housing placement services',
      'Home maintenance support',
      'Financial counseling',
    ],
  },
  {
    id: 3,
    name: 'Food Security Network',
    description: 'Ensuring access to nutritious meals through food banks, community kitchens, and nutrition education.',
    icon: Utensils,
    color: 'bg-orange-500',
    participants: '5,000+ individuals',
    duration: 'Daily operations',
    locations: '20 distribution centers',
    features: [
      'Food bank services',
      'Community meal programs',
      'Nutrition education',
      'Emergency food assistance',
    ],
  },
  {
    id: 4,
    name: 'Healthcare Access Initiative',
    description: 'Connecting communities with essential healthcare services and promoting wellness through various programs.',
    icon: Heart,
    color: 'bg-red-500',
    participants: '3,200+ patients',
    duration: 'Year-round',
    locations: '8 clinics',
    features: [
      'Mobile health clinics',
      'Preventive care programs',
      'Health insurance assistance',
      'Mental health support',
    ],
  },
]

export default function Programs() {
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
              Our Programs
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg leading-8 text-gray-600"
            >
              Comprehensive initiatives designed to address the most pressing needs in our communities. 
              Each program is carefully crafted to create sustainable, positive impact.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Programs section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
        <div className="space-y-20">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="lg:grid lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
                <div className="relative z-10 mx-auto max-w-2xl lg:col-span-7 lg:max-w-none lg:pt-6 xl:col-span-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-x-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${program.color}`}>
                        <program.icon className="h-8 w-8 text-white" aria-hidden="true" />
                      </div>
                      <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                        {program.name}
                      </h2>
                    </div>
                    <SocialShare
                      url={generateShareableUrl(`/programs/${program.id}`, {
                        utm_campaign: 'program_share',
                        utm_content: program.id.toString()
                      })}
                      title={`${program.name} - The Welfare Team`}
                      description={program.description}
                      hashtags={['WelfareTeam', 'CommunityPrograms', program.name.replace(/\s+/g, '')]}
                    />
                  </div>
                  
                  <p className="text-lg leading-8 text-gray-600 mb-8">
                    {program.description}
                  </p>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-8">
                    <div className="flex items-center gap-x-2">
                      <Users className="h-5 w-5 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{program.participants}</span>
                    </div>
                    <div className="flex items-center gap-x-2">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{program.duration}</span>
                    </div>
                    <div className="flex items-center gap-x-2">
                      <MapPin className="h-5 w-5 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{program.locations}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Program Features</h3>
                    <ul className="space-y-2">
                      {program.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-x-2">
                          <div className="h-2 w-2 rounded-full bg-primary-600" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="relative lg:col-span-5 lg:row-span-2 xl:col-span-6">
                  <div className="aspect-[3/2] overflow-hidden rounded-2xl bg-gray-900 lg:aspect-[4/3]">
                    <div className={`h-full w-full ${program.color} opacity-80 flex items-center justify-center`}>
                      <program.icon className="h-32 w-32 text-white opacity-50" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Impact Metrics */}
      <ImpactMetrics 
        title="Program Impact Overview"
        subtitle="Key metrics demonstrating the effectiveness of our community programs"
        className="py-24" 
      />

      {/* Program Outcomes */}
      <ProgramOutcomes 
        title="Program Success Stories & Outcomes"
        subtitle="Detailed results and achievements from our community-focused initiatives"
      />

      {/* Case Studies */}
      <CaseStudies 
        title="Real Impact Stories"
        subtitle="In-depth case studies showing how our programs create lasting community change"
      />

      {/* Related Content */}
      <RelatedContent
        title="Success Stories & Impact"
        items={[
          {
            id: '1',
            title: 'Sarah Johnson - Education Success Story',
            description: 'How our education program helped Sarah achieve her college dreams and pursue social work.',
            href: '/testimonials#sarah',
            category: 'Testimonials',
            type: 'testimonial',
            readTime: '3 min read',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
          },
          {
            id: '2',
            title: 'Michael Chen - Housing Stability',
            description: 'A family\'s journey from homelessness to stability through our housing assistance program.',
            href: '/testimonials#michael',
            category: 'Testimonials',
            type: 'testimonial',
            readTime: '4 min read',
            image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
          },
          {
            id: '3',
            title: 'Community Outreach Expansion',
            description: 'We\'re expanding our community outreach programs to serve more families in need.',
            href: '/announcements#outreach',
            category: 'Announcements',
            type: 'announcement',
            readTime: '2 min read',
            image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
          }
        ]}
      />

      {/* CTA section */}
      <div className="bg-gray-50">
        <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              Want to Get Involved?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600"
            >
              Whether you want to volunteer, donate, or partner with us, there are many ways 
              to support our programs and make a difference in your community.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-10 flex items-center justify-center gap-x-6"
            >
              <a
                href="/contact"
                className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
              >
                Contact Us
              </a>
              <a href="/about" className="text-sm font-semibold leading-6 text-gray-900">
                Learn more <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}