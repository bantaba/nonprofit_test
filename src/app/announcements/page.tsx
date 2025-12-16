'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, Tag } from 'lucide-react'

const announcements = [
  {
    id: 1,
    title: 'New Education Support Center Opening',
    excerpt: 'We are excited to announce the opening of our fifth education support center, providing tutoring and resources to 500 additional students.',
    content: 'Our new education support center in downtown will serve as a hub for academic excellence, offering after-school tutoring, college prep courses, and scholarship opportunities. The center features modern computer labs, quiet study spaces, and a library stocked with educational resources.',
    date: '2024-01-15',
    category: 'Education',
    author: 'Sarah Johnson',
    readTime: '3 min read',
  },
  {
    id: 2,
    title: 'Holiday Food Drive Success',
    excerpt: 'Thanks to our amazing community, we collected over 10,000 pounds of food during our annual holiday food drive.',
    content: 'The overwhelming response from our community during the holiday season has been incredible. With the help of 200+ volunteers and dozens of local businesses, we were able to provide holiday meals to over 1,000 families in need. Special thanks to all our partners and donors who made this possible.',
    date: '2024-01-10',
    category: 'Food Security',
    author: 'Michael Chen',
    readTime: '2 min read',
  },
  {
    id: 3,
    title: 'Mobile Health Clinic Expansion',
    excerpt: 'Our mobile health clinic program is expanding to serve three additional rural communities starting next month.',
    content: 'We are proud to announce the expansion of our mobile health clinic services to reach underserved rural areas. The new routes will provide essential healthcare services including preventive care, health screenings, and basic medical treatment to communities that previously had limited access to healthcare.',
    date: '2024-01-05',
    category: 'Healthcare',
    author: 'Dr. Maria Rodriguez',
    readTime: '4 min read',
  },
  {
    id: 4,
    title: 'Volunteer Appreciation Event',
    excerpt: 'Join us for our annual volunteer appreciation dinner to celebrate the incredible dedication of our volunteer community.',
    content: 'Mark your calendars for our annual volunteer appreciation event on February 14th. This special evening will honor the 500+ volunteers who have contributed over 15,000 hours of service this year. The event will feature dinner, awards ceremony, and special recognition for outstanding volunteers.',
    date: '2024-01-01',
    category: 'Community',
    author: 'Jennifer Lee',
    readTime: '2 min read',
  },
  {
    id: 5,
    title: 'Housing Program Milestone',
    excerpt: 'We have successfully helped our 1,000th family find safe and affordable housing through our housing assistance program.',
    content: 'This milestone represents years of dedicated work to address the housing crisis in our community. Our comprehensive approach includes rental assistance, housing placement services, and ongoing support to ensure families can maintain stable housing. We thank our housing partners and case workers for their tireless efforts.',
    date: '2023-12-28',
    category: 'Housing',
    author: 'Robert Kim',
    readTime: '3 min read',
  },
]

const categories = ['All', 'Education', 'Food Security', 'Healthcare', 'Community', 'Housing']

export default function Announcements() {
  return (
    <div className="bg-white">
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
              Announcements
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg leading-8 text-gray-600"
            >
              Stay updated with the latest news, program updates, and community achievements 
              from The Welfare Team Inc.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Announcements section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Announcements grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {announcements.map((announcement, index) => (
            <motion.article
              key={announcement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="relative isolate flex flex-col gap-8 lg:flex-row"
            >
              <div className="relative aspect-[16/9] sm:aspect-[2/1] lg:aspect-square lg:w-64 lg:shrink-0">
                <div className="absolute inset-0 rounded-2xl bg-gray-50 flex items-center justify-center">
                  <div className="text-center">
                    <Tag className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <span className="text-sm font-medium text-gray-600">{announcement.category}</span>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              
              <div>
                <div className="flex items-center gap-x-4 text-xs">
                  <time dateTime={announcement.date} className="text-gray-500 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(announcement.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </time>
                  <span className="text-gray-500 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {announcement.readTime}
                  </span>
                  <span className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">
                    {announcement.category}
                  </span>
                </div>
                
                <div className="group relative max-w-xl">
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                    <span className="absolute inset-0" />
                    {announcement.title}
                  </h3>
                  <p className="mt-5 text-sm leading-6 text-gray-600">{announcement.excerpt}</p>
                </div>
                
                <div className="mt-6 flex border-t border-gray-900/5 pt-6">
                  <div className="relative flex items-center gap-x-4">
                    <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-900">
                        {announcement.author.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="text-sm leading-6">
                      <p className="font-semibold text-gray-900">
                        {announcement.author}
                      </p>
                      <p className="text-gray-600">Author</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Load more button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <button className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600">
            Load More Announcements
          </button>
        </motion.div>
      </div>
    </div>
  )
}