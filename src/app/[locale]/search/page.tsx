'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import SearchBar from '@/components/SearchBar'
import ContentFilter from '@/components/ContentFilter'
import Breadcrumb from '@/components/Breadcrumb'
import { Search, FileText, Users, Heart, Megaphone } from 'lucide-react'

// Mock data for search results
const mockSearchResults = [
  {
    id: '1',
    title: 'Education Support Initiative',
    description: 'Comprehensive educational support including scholarships, tutoring, and school supplies for underserved students.',
    category: 'Programs',
    href: '/programs#education',
    type: 'program' as const
  },
  {
    id: '2',
    title: 'Safe Housing Program',
    description: 'Helping families find and maintain safe, affordable housing through assistance programs and support services.',
    category: 'Programs',
    href: '/programs#housing',
    type: 'program' as const
  },
  {
    id: '3',
    title: 'Food Security Network',
    description: 'Ensuring access to nutritious meals through food banks, community kitchens, and nutrition education.',
    category: 'Programs',
    href: '/programs#food',
    type: 'program' as const
  },
  {
    id: '4',
    title: 'Healthcare Access Initiative',
    description: 'Connecting communities with essential healthcare services and promoting wellness through various programs.',
    category: 'Programs',
    href: '/programs#healthcare',
    type: 'program' as const
  },
  {
    id: '5',
    title: 'Sarah Johnson - Education Success Story',
    description: 'How our education program helped Sarah achieve her college dreams and pursue social work.',
    category: 'Testimonials',
    href: '/testimonials#sarah',
    type: 'service' as const
  },
  {
    id: '6',
    title: 'Michael Chen - Housing Stability',
    description: 'A family\'s journey from homelessness to stability through our housing assistance program.',
    category: 'Testimonials',
    href: '/testimonials#michael',
    type: 'service' as const
  },
  {
    id: '7',
    title: 'About The Welfare Team',
    description: 'Learn about our mission, values, and the impact we\'re making in communities across the country.',
    category: 'About',
    href: '/about',
    type: 'page' as const
  },
  {
    id: '8',
    title: 'Contact Us',
    description: 'Get in touch with our team to learn more about our programs or to get involved.',
    category: 'Contact',
    href: '/contact',
    type: 'page' as const
  },
  {
    id: '9',
    title: 'Community Outreach Expansion',
    description: 'We\'re expanding our community outreach programs to serve more families in need.',
    category: 'Announcements',
    href: '/announcements#outreach',
    type: 'service' as const
  },
  {
    id: '10',
    title: 'Volunteer Opportunities',
    description: 'Join our team of dedicated volunteers and make a direct impact in your community.',
    category: 'Services',
    href: '/contact#volunteer',
    type: 'service' as const
  }
]

const categories = [
  { id: 'programs', label: 'Programs', count: 4 },
  { id: 'testimonials', label: 'Testimonials', count: 2 },
  { id: 'about', label: 'About', count: 1 },
  { id: 'contact', label: 'Contact', count: 1 },
  { id: 'announcements', label: 'Announcements', count: 1 },
  { id: 'services', label: 'Services', count: 1 }
]

const sortOptions = [
  { id: 'relevance', label: 'Relevance', direction: 'desc' as const },
  { id: 'title', label: 'Title', direction: 'asc' as const },
  { id: 'category', label: 'Category', direction: 'asc' as const }
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [currentSort, setCurrentSort] = useState<{ by: string; direction: 'asc' | 'desc' }>({ by: 'relevance', direction: 'desc' })
  const [currentView, setCurrentView] = useState<'grid' | 'list'>('grid')
  const [filteredResults, setFilteredResults] = useState(mockSearchResults)

  useEffect(() => {
    let results = [...mockSearchResults]

    // Filter by search query
    if (searchQuery) {
      results = results.filter(result =>
        result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      results = results.filter(result =>
        selectedCategories.some(category =>
          result.category.toLowerCase() === category.toLowerCase()
        )
      )
    }

    // Sort results
    results.sort((a, b) => {
      switch (currentSort.by) {
        case 'title':
          return currentSort.direction === 'asc' 
            ? a.title.localeCompare(b.title)
            : b.title.localeCompare(a.title)
        case 'category':
          return currentSort.direction === 'asc'
            ? a.category.localeCompare(b.category)
            : b.category.localeCompare(a.category)
        default:
          return 0 // Relevance sorting would be more complex in real implementation
      }
    })

    setFilteredResults(results)
  }, [searchQuery, selectedCategories, currentSort])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const getIconForCategory = (category: string) => {
    switch (category.toLowerCase()) {
      case 'programs':
        return Heart
      case 'testimonials':
        return Users
      case 'announcements':
        return Megaphone
      default:
        return FileText
    }
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-8">
        <Breadcrumb />
      </div>

      {/* Header */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-6"
          >
            <div className="rounded-full bg-blue-100 p-4">
              <Search className="h-8 w-8 text-blue-600" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl"
          >
            Search & Discover
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto"
          >
            Find programs, services, testimonials, and information about The Welfare Team's impact in communities.
          </motion.p>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <SearchBar
            results={mockSearchResults}
            onSearch={handleSearch}
            showFilters={false}
          />
        </motion.div>
      </div>

      {/* Content Filter */}
      <ContentFilter
        categories={categories}
        sortOptions={sortOptions}
        onCategoryChange={setSelectedCategories}
        onSortChange={(by, direction) => setCurrentSort({ by, direction })}
        onViewChange={setCurrentView}
        selectedCategories={selectedCategories}
        currentSort={currentSort}
        currentView={currentView}
      />

      {/* Results */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        {/* Results Count */}
        <div className="mb-8">
          <p className="text-sm text-gray-600">
            {filteredResults.length} result{filteredResults.length !== 1 ? 's' : ''} found
            {searchQuery && ` for "${searchQuery}"`}
          </p>
        </div>

        {/* Results Grid/List */}
        {filteredResults.length > 0 ? (
          <div className={`${
            currentView === 'grid' 
              ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3' 
              : 'space-y-6'
          }`}>
            {filteredResults.map((result, index) => {
              const IconComponent = getIconForCategory(result.category)
              return (
                <motion.article
                  key={result.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`group ${
                    currentView === 'grid' 
                      ? 'block' 
                      : 'flex gap-6 items-start'
                  }`}
                >
                  <a href={result.href} className="block">
                    <div className={`${
                      currentView === 'grid' 
                        ? 'rounded-lg border border-gray-200 p-6 hover:border-blue-300 hover:shadow-md transition-all' 
                        : 'flex gap-6 p-6 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all'
                    }`}>
                      {/* Icon */}
                      <div className={`${
                        currentView === 'grid' 
                          ? 'mb-4' 
                          : 'flex-shrink-0'
                      }`}>
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 group-hover:bg-blue-200 transition-colors">
                          <IconComponent className="h-6 w-6 text-blue-600" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className={currentView === 'list' ? 'flex-1 min-w-0' : ''}>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
                            {result.category}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                          {result.title}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-3">
                          {result.description}
                        </p>
                      </div>
                    </div>
                  </a>
                </motion.article>
              )
            })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSearchQuery('')
                setSelectedCategories([])
              }}
              className="text-blue-600 hover:text-blue-500 font-medium"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}