'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react'
import Link from 'next/link'

interface CaseStudy {
  id: string
  title: string
  summary: string
  fullStory: string
  program: string
  location: string
  date: string
  participants: string
  outcomes: string[]
  image?: string
  featured?: boolean
}

interface CaseStudiesProps {
  caseStudies?: CaseStudy[]
  title?: string
  subtitle?: string
  showAll?: boolean
  className?: string
}

const defaultCaseStudies: CaseStudy[] = [
  {
    id: 'riverside-education',
    title: 'Riverside Elementary Transformation',
    summary: 'How our education support program turned around a struggling school district.',
    fullStory: 'When we first partnered with Riverside Elementary, only 42% of students were meeting grade-level reading standards. Through our comprehensive education support program, we provided after-school tutoring, teacher training, and family engagement initiatives. Within two years, reading proficiency increased to 89%, and the school became a model for other districts.',
    program: 'Education Support',
    location: 'Riverside, CA',
    date: '2022-2024',
    participants: '450 students, 25 teachers, 200 families',
    outcomes: [
      '89% reading proficiency (up from 42%)',
      '95% student attendance rate',
      '78% parent engagement in school activities',
      'Zero teacher turnover in year two'
    ],
    featured: true
  },
  {
    id: 'downtown-housing',
    title: 'Downtown Housing Initiative Success',
    summary: 'A comprehensive approach to addressing homelessness in the downtown core.',
    fullStory: 'Our downtown housing initiative addressed chronic homelessness through a housing-first approach combined with wraparound services. We partnered with local developers to create affordable units and provided case management, job training, and mental health support. The program has maintained a 94% housing retention rate.',
    program: 'Housing Assistance',
    location: 'Downtown Metro Area',
    date: '2023-Present',
    participants: '156 individuals and families',
    outcomes: [
      '94% housing retention after 12 months',
      '67% of participants gained employment',
      '89% reported improved mental health',
      '$2.1M saved in emergency services costs'
    ]
  },
  {
    id: 'rural-health-clinic',
    title: 'Mobile Health Clinic Expansion',
    summary: 'Bringing healthcare access to underserved rural communities.',
    fullStory: 'Our mobile health clinic program expanded to serve three rural counties with limited healthcare access. The clinics provide preventive care, chronic disease management, and health education. We\'ve seen significant improvements in health outcomes and reduced emergency room visits.',
    program: 'Healthcare Access',
    location: 'Rural Counties (3)',
    date: '2023-2024',
    participants: '2,847 patients across 15 communities',
    outcomes: [
      '2,847 patients served in first year',
      '45% reduction in emergency room visits',
      '92% patient satisfaction rate',
      '15 new community health partnerships'
    ]
  }
]

export default function CaseStudies({
  caseStudies = defaultCaseStudies,
  title = 'Success Stories in Action',
  subtitle = 'Deep dives into how our programs create lasting change',
  showAll = false,
  className = ''
}: CaseStudiesProps) {
  const displayedCaseStudies = showAll ? caseStudies : caseStudies.slice(0, 3)

  return (
    <div className={`bg-white py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-lg leading-8 text-gray-600"
          >
            {subtitle}
          </motion.p>
        </div>

        <div className="space-y-16">
          {displayedCaseStudies.map((caseStudy, index) => (
            <motion.article
              key={caseStudy.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden rounded-2xl ${
                caseStudy.featured 
                  ? 'bg-gradient-to-br from-primary-50 to-primary-100 border-2 border-primary-200' 
                  : 'bg-gray-50'
              } p-8 lg:p-12`}
            >
              {caseStudy.featured && (
                <div className="absolute top-6 right-6">
                  <span className="inline-flex items-center rounded-full bg-primary-600 px-3 py-1 text-sm font-medium text-white">
                    Featured Story
                  </span>
                </div>
              )}

              <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
                <div className="lg:col-span-8">
                  <div className="mb-6">
                    <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-sm font-medium text-primary-700 mb-4">
                      {caseStudy.program}
                    </span>
                    <h3 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">
                      {caseStudy.title}
                    </h3>
                    <p className="text-lg text-gray-600 mb-6">
                      {caseStudy.summary}
                    </p>
                  </div>

                  {/* Case Study Details */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-600">{caseStudy.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-600">{caseStudy.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-600">{caseStudy.participants}</span>
                    </div>
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-6">
                    {caseStudy.fullStory}
                  </p>

                  {/* Key Outcomes */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Outcomes</h4>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {caseStudy.outcomes.map((outcome, outcomeIndex) => (
                        <div key={outcomeIndex} className="flex items-start gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary-600 mt-2 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-primary-200 to-primary-300">
                    {caseStudy.image ? (
                      <img
                        src={caseStudy.image}
                        alt={caseStudy.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center">
                        <Users className="h-24 w-24 text-primary-600 opacity-50" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {!showAll && caseStudies.length > 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-md bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
            >
              View All Case Studies
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  )
}