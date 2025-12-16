'use client'

import { useState, useEffect } from 'react'
import { Search, X, Filter } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { BaseComponentProps } from '@/types'

interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  href: string;
  type: 'program' | 'service' | 'page';
}

interface SearchBarProps extends BaseComponentProps {
  placeholder?: string;
  onSearch?: (query: string, filters: string[]) => void;
  results?: SearchResult[];
  showFilters?: boolean;
  categories?: string[];
}

/**
 * Search bar component with filtering and real-time results
 */
export default function SearchBar({
  placeholder = "Search programs, services, or content...",
  onSearch,
  results = [],
  showFilters = true,
  categories = ['All', 'Programs', 'Services', 'About'],
  className = ''
}: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState<string[]>(['All'])
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([])

  useEffect(() => {
    if (query.length > 0) {
      setIsOpen(true)
      // Filter results based on query and selected filters
      const filtered = results.filter(result => {
        const matchesQuery = result.title.toLowerCase().includes(query.toLowerCase()) ||
                           result.description.toLowerCase().includes(query.toLowerCase())
        const matchesFilter = selectedFilters.includes('All') || 
                            selectedFilters.some(filter => 
                              result.category.toLowerCase() === filter.toLowerCase() ||
                              result.type.toLowerCase() === filter.toLowerCase()
                            )
        return matchesQuery && matchesFilter
      })
      setFilteredResults(filtered)
      onSearch?.(query, selectedFilters)
    } else {
      setIsOpen(false)
      setFilteredResults([])
    }
  }, [query, selectedFilters, results, onSearch])

  const handleFilterToggle = (filter: string) => {
    if (filter === 'All') {
      setSelectedFilters(['All'])
    } else {
      setSelectedFilters(prev => {
        const newFilters = prev.includes(filter)
          ? prev.filter(f => f !== filter)
          : [...prev.filter(f => f !== 'All'), filter]
        return newFilters.length === 0 ? ['All'] : newFilters
      })
    }
  }

  const clearSearch = () => {
    setQuery('')
    setIsOpen(false)
    setFilteredResults([])
  }

  return (
    <div className={`relative ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="block w-full rounded-lg border-0 py-3 pl-10 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
          placeholder={placeholder}
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 flex items-center pr-3"
          >
            <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {/* Filters */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex flex-wrap gap-2"
        >
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Filter className="h-4 w-4" />
            <span>Filter by:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleFilterToggle(category)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                selectedFilters.includes(category)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>
      )}

      {/* Search Results */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 mt-2 w-full rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5"
          >
            <div className="max-h-96 overflow-y-auto p-2">
              {filteredResults.length > 0 ? (
                <div className="space-y-1">
                  {filteredResults.map((result) => (
                    <a
                      key={result.id}
                      href={result.href}
                      className="block rounded-md p-3 hover:bg-gray-50 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-900">
                            {result.title}
                          </h4>
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {result.description}
                          </p>
                        </div>
                        <span className="ml-3 inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
                          {result.category}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-sm text-gray-500">
                  No results found for "{query}"
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}