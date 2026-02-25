'use client'

import { motion } from 'framer-motion'
import Breadcrumb from '@/components/Breadcrumb'
import ImpactDashboard from '@/components/ImpactDashboard'
import ImpactMetrics from '@/components/ImpactMetrics'
import ProgramOutcomes from '@/components/ProgramOutcomes'
import CaseStudies from '@/components/CaseStudies'
import RelatedContent from '@/components/RelatedContent'
import SocialShare from '@/components/SocialShare'
import { generateShareableUrl } from '@/lib/metadata'

export default function Impact() {
  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-8">
        <Breadcrumb />
      </div>
      
      {/* Hero section */}
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-4xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center mb-8"
            >
              <SocialShare
                url={generateShareableUrl('/impact', {
                  utm_campaign: 'impact_share',
                  utm_content: 'impact_page'
                })}
                title="Our Impact - The Welfare Team"
                description="See the measurable difference we're making in communities through our comprehensive programs and initiatives."
                hashtags={['WelfareTeam', 'CommunityImpact', 'SocialChange']}
              />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl"
            >
              Our Impact & Outcomes
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg leading-8 text-gray-600 max-w-3xl mx-auto"
            >
              Discover the measurable difference we're making in communities through data-driven 
              program outcomes, success stories, and comprehensive impact metrics. Every number 
              represents a life changed, a family supported, and a community strengthened.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Impact Dashboard - Comprehensive overview */}
      <ImpactDashboard 
        impactData={{
          totalBeneficiaries: 12847,
          programsActive: 4,
          successRate: 94,
          communityPartners: 45,
          yearOverYearGrowth: 23
        }}
        programSummaries={[
          {
            programId: 'education-support',
            programName: 'Education Support',
            totalParticipants: 2847,
            successRate: 96,
            keyMetrics: [
              { label: 'Graduation Rate', value: '96%', change: '+8%', changeType: 'positive' },
              { label: 'College Enrollment', value: '78%', change: '+12%', changeType: 'positive' }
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
              { label: 'Housing Retention', value: '92%', change: '+5%', changeType: 'positive' },
              { label: 'Avg. Time to Housing', value: '45 days', change: '-15 days', changeType: 'positive' }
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
              { label: 'Meals Provided', value: '485K', change: '+67K', changeType: 'positive' },
              { label: 'Food Insecurity Reduction', value: '67%', change: '+12%', changeType: 'positive' }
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
              { label: 'Patients Served', value: '3,200', change: '+24%', changeType: 'positive' },
              { label: 'Satisfaction Rate', value: '91%', change: '+3%', changeType: 'positive' }
            ],
            recentOutcomes: [
              'Expanded mobile clinic services to 8 locations',
              'Provided preventive care to 3,200+ patients',
              'Achieved 91% patient satisfaction rate'
            ]
          }
        ]}
      />

      {/* Detailed Impact Metrics */}
      <ImpactMetrics 
        title="Key Performance Indicators"
        subtitle="Tracking our progress across all program areas"
        className="py-24 bg-gray-50" 
      />

      {/* Program Outcomes - Detailed results */}
      <ProgramOutcomes 
        title="Detailed Program Outcomes"
        subtitle="In-depth analysis of program effectiveness and community impact"
      />

      {/* Case Studies - Real stories */}
      <CaseStudies 
        title="Impact Stories"
        subtitle="Real stories of transformation and community change"
        className="bg-gray-50"
      />

      {/* Success Metrics Visualization */}
      <div className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              Success Metrics Visualization
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="mt-4 text-lg leading-8 text-gray-600"
            >
              Visual representation of our program effectiveness and community impact trends
            </motion.p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Program Success Rates */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Program Success Rates</h3>
              <div className="space-y-4">
                {[
                  { program: 'Education Support', rate: 96, color: 'bg-blue-500' },
                  { program: 'Housing Assistance', rate: 92, color: 'bg-green-500' },
                  { program: 'Food Security', rate: 89, color: 'bg-orange-500' },
                  { program: 'Healthcare Access', rate: 91, color: 'bg-red-500' }
                ].map((item, index) => (
                  <div key={item.program} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{item.program}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.rate}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                          viewport={{ once: true }}
                          className={`h-2 rounded-full ${item.color}`}
                        />
                      </div>
                      <span className="text-sm font-bold text-gray-900 w-10">{item.rate}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Community Reach Growth */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Community Reach Growth</h3>
              <div className="space-y-4">
                {[
                  { year: '2021', beneficiaries: 8500, growth: 0 },
                  { year: '2022', beneficiaries: 10200, growth: 20 },
                  { year: '2023', beneficiaries: 11800, growth: 16 },
                  { year: '2024', beneficiaries: 12847, growth: 9 }
                ].map((item, index) => (
                  <div key={item.year} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{item.year}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600 w-20">{item.beneficiaries.toLocaleString()}</span>
                      {item.growth > 0 && (
                        <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded">
                          +{item.growth}%
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Related Content */}
      <RelatedContent
        title="Explore More Impact Stories"
        items={[
          {
            id: '1',
            title: 'Annual Impact Report 2024',
            description: 'Comprehensive overview of our achievements, challenges, and future goals.',
            href: '/reports/annual-2024',
            category: 'Reports',
            type: 'page',
            readTime: '15 min read',
            image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
          },
          {
            id: '2',
            title: 'Community Partnership Success',
            description: 'How local partnerships amplify our impact and create sustainable change.',
            href: '/testimonials#partnerships',
            category: 'Testimonials',
            type: 'testimonial',
            readTime: '5 min read',
            image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
          },
          {
            id: '3',
            title: 'Volunteer Impact Stories',
            description: 'Meet the volunteers who make our programs possible and hear their stories.',
            href: '/testimonials#volunteers',
            category: 'Testimonials',
            type: 'testimonial',
            readTime: '7 min read',
            image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
          }
        ]}
        className="bg-gray-50"
      />

      {/* CTA section */}
      <div className="bg-white">
        <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              Be Part of Our Impact
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600"
            >
              Every contribution, whether time, resources, or expertise, helps us expand our 
              impact and reach more communities in need. Join us in creating lasting change.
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
                Get Involved
              </a>
              <a href="/programs" className="text-sm font-semibold leading-6 text-gray-900">
                View Our Programs <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}