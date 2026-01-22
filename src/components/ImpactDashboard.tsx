'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Users, Award, Building2, Calendar, Target, CheckCircle } from 'lucide-react'
import { ImpactData, ProgramImpactSummary, ProgramMetric } from '@/types'

interface ImpactDashboardProps {
  impactData: ImpactData
  programSummaries: ProgramImpactSummary[]
  title?: string
  subtitle?: string
  className?: string
}

const defaultImpactData: ImpactData = {
  totalBeneficiaries: 12847,
  programsActive: 4,
  successRate: 94,
  communityPartners: 45,
  yearOverYearGrowth: 23
}

const defaultProgramSummaries: ProgramImpactSummary[] = [
  {
    programId: 'education-support',
    programName: 'Education Support',
    totalParticipants: 2847,
    successRate: 96,
    keyMetrics: [
      { label: 'Graduation Rate', value: '96%', icon: Award, change: '+8%', changeType: 'positive' },
      { label: 'College Enrollment', value: '78%', icon: TrendingUp, change: '+12%', changeType: 'positive' }
    ],
    recentOutcomes: [
      'Increased graduation rates by 23% in participating schools',
      'Provided $2.3M in scholarships and educational support',
      'Established 15 new tutoring centers'
    ]
  },
  {
    programId: 'housing-assistance',
    programName: 'Housing Assistance',
    totalParticipants: 1234,
    successRate: 92,
    keyMetrics: [
      { label: 'Housing Retention', value: '92%', icon: CheckCircle, change: '+5%', changeType: 'positive' },
      { label: 'Avg. Time to Housing', value: '45 days', icon: Calendar, change: '-15 days', changeType: 'positive' }
    ],
    recentOutcomes: [
      'Prevented homelessness for 1,234 families',
      'Reduced time to permanent housing by 60%',
      'Connected families with wraparound services'
    ]
  },
  {
    programId: 'food-security',
    programName: 'Food Security',
    totalParticipants: 5000,
    successRate: 89,
    keyMetrics: [
      { label: 'Meals Provided', value: '485K', icon: Users, change: '+67K', changeType: 'positive' },
      { label: 'Food Insecurity Reduction', value: '67%', icon: TrendingUp, change: '+12%', changeType: 'positive' }
    ],
    recentOutcomes: [
      'Distributed 485,000 nutritious meals',
      'Reduced food insecurity by 67%',
      'Established 8 community gardens'
    ]
  },
  {
    programId: 'healthcare-access',
    programName: 'Healthcare Access',
    totalParticipants: 3200,
    successRate: 91,
    keyMetrics: [
      { label: 'Patients Served', value: '3,200', icon: Users, change: '+24%', changeType: 'positive' },
      { label: 'Satisfaction Rate', value: '91%', icon: Award, change: '+3%', changeType: 'positive' }
    ],
    recentOutcomes: [
      'Expanded mobile clinic services to 8 locations',
      'Provided preventive care to 3,200+ patients',
      'Achieved 91% patient satisfaction rate'
    ]
  }
]

export default function ImpactDashboard({
  impactData = defaultImpactData,
  programSummaries = defaultProgramSummaries,
  title = 'Program Impact Dashboard',
  subtitle = 'Comprehensive overview of our community impact and program success metrics',
  className = ''
}: ImpactDashboardProps) {
  const overallMetrics = [
    {
      label: 'Total Beneficiaries',
      value: impactData.totalBeneficiaries.toLocaleString(),
      icon: Users,
      description: 'Individuals and families served across all programs'
    },
    {
      label: 'Active Programs',
      value: impactData.programsActive.toString(),
      icon: Target,
      description: 'Comprehensive programs addressing community needs'
    },
    {
      label: 'Overall Success Rate',
      value: `${impactData.successRate}%`,
      icon: Award,
      description: 'Participants achieving their program goals'
    },
    {
      label: 'Community Partners',
      value: impactData.communityPartners.toString(),
      icon: Building2,
      description: 'Local organizations and businesses supporting our mission'
    },
    {
      label: 'Year-over-Year Growth',
      value: `+${impactData.yearOverYearGrowth}%`,
      icon: TrendingUp,
      description: 'Growth in program reach and community impact'
    }
  ]

  return (
    <div className={`bg-white py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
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

        {/* Overall Impact Metrics */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-gray-900 mb-8 text-center"
          >
            Overall Impact
          </motion.h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {overallMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-600">
                    <metric.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                <div className="mb-2">
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {metric.value}
                  </div>
                  <div className="text-sm font-medium text-gray-700">
                    {metric.label}
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 leading-relaxed">
                  {metric.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Program-Specific Impact */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-gray-900 mb-8 text-center"
          >
            Program-Specific Impact
          </motion.h3>
          
          <div className="space-y-12">
            {programSummaries.map((program, index) => (
              <motion.div
                key={program.programId}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-2xl bg-gray-50 p-8"
              >
                <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
                  {/* Program Overview */}
                  <div className="lg:col-span-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">
                      {program.programName}
                    </h4>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Total Participants</span>
                        <span className="font-semibold text-gray-900">
                          {program.totalParticipants.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Success Rate</span>
                        <span className="font-semibold text-green-600">
                          {program.successRate}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="lg:col-span-4">
                    <h5 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h5>
                    <div className="space-y-4">
                      {program.keyMetrics.map((metric, metricIndex) => (
                        <div key={metricIndex} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {metric.icon && <metric.icon className="h-4 w-4 text-primary-600" />}
                            <span className="text-sm text-gray-600">{metric.label}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900">{metric.value}</span>
                            {metric.change && (
                              <span className={`text-xs font-medium ${
                                metric.changeType === 'positive' ? 'text-green-600' :
                                metric.changeType === 'negative' ? 'text-red-600' :
                                'text-gray-600'
                              }`}>
                                {metric.change}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Outcomes */}
                  <div className="lg:col-span-4">
                    <h5 className="text-lg font-semibold text-gray-900 mb-4">Recent Outcomes</h5>
                    <ul className="space-y-2">
                      {program.recentOutcomes.map((outcome, outcomeIndex) => (
                        <li key={outcomeIndex} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Help Us Expand Our Impact
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Your support enables us to reach more communities and create lasting change. 
              Join us in building stronger, more resilient communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-base font-semibold text-primary-600 shadow-sm hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get Involved
              </a>
              <a
                href="/programs"
                className="inline-flex items-center justify-center rounded-md border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-primary-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Learn More About Our Programs
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}