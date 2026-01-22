'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Users, Heart, Award } from 'lucide-react'

interface MetricData {
  id: string
  label: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon: React.ComponentType<{ className?: string }>
  description?: string
}

interface ImpactMetricsProps {
  title?: string
  subtitle?: string
  metrics?: MetricData[]
  className?: string
}

const defaultMetrics: MetricData[] = [
  {
    id: 'lives-impacted',
    label: 'Lives Impacted',
    value: '10,247',
    change: '+15% this year',
    changeType: 'positive',
    icon: Users,
    description: 'Total individuals and families served across all programs'
  },
  {
    id: 'success-rate',
    label: 'Program Success Rate',
    value: '94%',
    change: '+3% from last year',
    changeType: 'positive',
    icon: Award,
    description: 'Participants who achieved their program goals'
  },
  {
    id: 'community-satisfaction',
    label: 'Community Satisfaction',
    value: '4.8/5',
    change: 'Consistently high',
    changeType: 'positive',
    icon: Heart,
    description: 'Average rating from program participants'
  },
  {
    id: 'program-growth',
    label: 'Program Expansion',
    value: '25',
    change: '+8 new locations',
    changeType: 'positive',
    icon: TrendingUp,
    description: 'Active program locations across communities'
  }
]

export default function ImpactMetrics({
  title = 'Our Impact',
  subtitle = 'Measuring the difference we make together',
  metrics = defaultMetrics,
  className = ''
}: ImpactMetricsProps) {
  return (
    <div className={`bg-white ${className}`}>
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

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-600">
                  <metric.icon className="h-6 w-6 text-white" />
                </div>
                {metric.change && (
                  <span className={`text-sm font-medium ${
                    metric.changeType === 'positive' ? 'text-green-600' :
                    metric.changeType === 'negative' ? 'text-red-600' :
                    'text-gray-600'
                  }`}>
                    {metric.change}
                  </span>
                )}
              </div>
              
              <div className="mb-2">
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-gray-700">
                  {metric.label}
                </div>
              </div>
              
              {metric.description && (
                <p className="text-sm text-gray-600 leading-relaxed">
                  {metric.description}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}