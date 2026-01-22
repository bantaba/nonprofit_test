'use client'

import { motion } from 'framer-motion'
import { CheckCircle, TrendingUp, Users, Calendar } from 'lucide-react'

interface OutcomeData {
  id: string
  title: string
  description: string
  metrics: {
    label: string
    value: string
    icon?: React.ComponentType<{ className?: string }>
  }[]
  achievements: string[]
  timeframe: string
  image?: string
}

interface ProgramOutcomesProps {
  outcomes?: OutcomeData[]
  title?: string
  subtitle?: string
  className?: string
}

const defaultOutcomes: OutcomeData[] = [
  {
    id: 'education-outcomes',
    title: 'Education Support Success',
    description: 'Our education programs have transformed lives by providing access to quality learning opportunities and resources.',
    timeframe: '2023-2024 Academic Year',
    metrics: [
      { label: 'Students Supported', value: '2,847', icon: Users },
      { label: 'Graduation Rate', value: '96%', icon: TrendingUp },
      { label: 'College Enrollment', value: '78%', icon: CheckCircle }
    ],
    achievements: [
      'Increased high school graduation rates by 23% in participating schools',
      'Provided $2.3M in scholarships and educational support',
      'Established 15 new tutoring centers in underserved communities',
      '89% of participants reported improved academic confidence'
    ]
  },
  {
    id: 'housing-outcomes',
    title: 'Housing Stability Impact',
    description: 'Through our housing assistance programs, families have found stability and security in safe, affordable homes.',
    timeframe: 'Past 12 Months',
    metrics: [
      { label: 'Families Housed', value: '1,234', icon: Users },
      { label: 'Housing Retention', value: '92%', icon: TrendingUp },
      { label: 'Average Time to Housing', value: '45 days', icon: Calendar }
    ],
    achievements: [
      'Prevented homelessness for 1,234 families',
      'Reduced average time to permanent housing by 60%',
      'Maintained 92% housing retention rate after 12 months',
      'Connected families with wraparound support services'
    ]
  },
  {
    id: 'food-security-outcomes',
    title: 'Food Security Results',
    description: 'Our food programs ensure no one in our community goes hungry while promoting nutrition education and food independence.',
    timeframe: 'Annual Impact',
    metrics: [
      { label: 'Meals Provided', value: '485K', icon: Users },
      { label: 'Food Insecurity Reduction', value: '67%', icon: TrendingUp },
      { label: 'Nutrition Education Participants', value: '3,200', icon: CheckCircle }
    ],
    achievements: [
      'Distributed 485,000 nutritious meals to families in need',
      'Reduced food insecurity by 67% in target communities',
      'Trained 3,200 individuals in nutrition and budgeting skills',
      'Established 8 community gardens for sustainable food access'
    ]
  }
]

export default function ProgramOutcomes({
  outcomes = defaultOutcomes,
  title = 'Program Outcomes & Success Stories',
  subtitle = 'Real results from our community-focused initiatives',
  className = ''
}: ProgramOutcomesProps) {
  return (
    <div className={`bg-gray-50 py-24 ${className}`}>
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

        <div className="space-y-20">
          {outcomes.map((outcome, index) => (
            <motion.div
              key={outcome.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="lg:grid lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
                <div className="relative z-10 mx-auto max-w-2xl lg:col-span-7 lg:max-w-none lg:pt-6 xl:col-span-6">
                  <div className="mb-6">
                    <span className="inline-flex items-center rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-800 mb-4">
                      {outcome.timeframe}
                    </span>
                    <h3 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">
                      {outcome.title}
                    </h3>
                    <p className="text-lg leading-8 text-gray-600">
                      {outcome.description}
                    </p>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
                    {outcome.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          {metric.icon && <metric.icon className="h-5 w-5 text-primary-600" />}
                          <span className="text-sm font-medium text-gray-600">{metric.label}</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Key Achievements */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Achievements</h4>
                    <ul className="space-y-3">
                      {outcome.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="relative lg:col-span-5 lg:row-span-2 xl:col-span-6">
                  <div className="aspect-[3/2] overflow-hidden rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 lg:aspect-[4/3]">
                    {outcome.image ? (
                      <img
                        src={outcome.image}
                        alt={outcome.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center">
                        <TrendingUp className="h-32 w-32 text-primary-600 opacity-50" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}