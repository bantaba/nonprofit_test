'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Clock, User, Tag } from 'lucide-react'
import { BaseComponentProps } from '@/types'

interface RelatedItem {
  id: string
  title: string
  description: string
  href: string
  category: string
  readTime?: string
  author?: string
  image?: string
  type: 'program' | 'testimonial' | 'announcement' | 'page'
}

interface RelatedContentProps extends BaseComponentProps {
  items: RelatedItem[]
  title?: string
  maxItems?: number
  showImages?: boolean
  layout?: 'grid' | 'list'
}

export default function RelatedContent({
  items,
  title = "Related Content",
  maxItems = 3,
  showImages = true,
  layout = 'grid',
  className = ''
}: RelatedContentProps) {
  const displayItems = items.slice(0, maxItems)

  if (displayItems.length === 0) {
    return null
  }

  return (
    <section className={`bg-gray-50 py-16 ${className}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Discover more content that might interest you
          </p>
        </div>

        <div className={layout === 'grid' ? 'grid gap-8 lg:grid-cols-3' : 'space-y-6'}>
          {displayItems.map((item, index) => (
            <article
              key={item.id}
              className={`group relative ${layout === 'grid' ? 'flex flex-col' : 'flex gap-6'}`}
            >
              <Link href={item.href} className="block">
                <div className={layout === 'grid' ? 'flex flex-col h-full' : 'flex gap-6 items-start'}>
                  {showImages && item.image && (
                    <div className={`${
                      layout === 'grid' 
                        ? 'aspect-[16/9] w-full mb-4' 
                        : 'w-32 h-24 flex-shrink-0'
                    } overflow-hidden rounded-lg bg-gray-200`}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className={layout === 'grid' ? 'flex-1' : 'flex-1 min-w-0'}>
                    <div className="flex items-center gap-4 mb-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
                        <Tag className="h-3 w-3" />
                        {item.category}
                      </span>
                      {item.readTime && (
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="h-3 w-3" />
                          {item.readTime}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between">
                      {item.author && (
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <User className="h-3 w-3" />
                          {item.author}
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-sm font-medium text-blue-600 group-hover:gap-2 transition-all">
                        Read more
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {items.length > maxItems && (
          <div className="text-center mt-12">
            <Link
              href="/search"
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              View All Content
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}