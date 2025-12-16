'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, Grid, List, SortAsc, SortDesc } from 'lucide-react'
import { BaseComponentProps } from '@/types'

interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

interface SortOption {
  id: string;
  label: string;
  direction: 'asc' | 'desc';
}

interface ContentFilterProps extends BaseComponentProps {
  categories: FilterOption[];
  sortOptions: SortOption[];
  onCategoryChange: (categories: string[]) => void;
  onSortChange: (sortBy: string, direction: 'asc' | 'desc') => void;
  onViewChange?: (view: 'grid' | 'list') => void;
  selectedCategories: string[];
  currentSort: { by: string; direction: 'asc' | 'desc' };
  currentView?: 'grid' | 'list';
  showViewToggle?: boolean;
}

/**
 * Content filtering and sorting component
 */
export default function ContentFilter({
  categories,
  sortOptions,
  onCategoryChange,
  onSortChange,
  onViewChange,
  selectedCategories,
  currentSort,
  currentView = 'grid',
  showViewToggle = true,
  className = ''
}: ContentFilterProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const handleCategoryToggle = (categoryId: string) => {
    const newCategories = selectedCategories.includes(categoryId)
      ? selectedCategories.filter(id => id !== categoryId)
      : [...selectedCategories, categoryId]
    onCategoryChange(newCategories)
  }

  const handleSortChange = (sortId: string) => {
    const sortOption = sortOptions.find(option => option.id === sortId)
    if (sortOption) {
      onSortChange(sortOption.id, sortOption.direction)
    }
  }

  return (
    <div className={`bg-white border-b border-gray-200 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4">
        {/* Filter Controls */}
        <div className="flex items-center gap-4">
          {/* Category Filter */}
          <div className="relative">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Filter className="h-4 w-4" />
              Filter
              {selectedCategories.length > 0 && (
                <span className="ml-1 rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
                  {selectedCategories.length}
                </span>
              )}
            </button>

            {isFilterOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute left-0 z-10 mt-2 w-64 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5"
              >
                <div className="p-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category.id} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category.id)}
                          onChange={() => handleCategoryToggle(category.id)}
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">
                          {category.label}
                          {category.count && (
                            <span className="ml-1 text-gray-500">({category.count})</span>
                          )}
                        </span>
                      </label>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => onCategoryChange([])}
                      className="text-sm text-blue-600 hover:text-blue-500"
                    >
                      Clear all filters
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sort Options */}
          <select
            value={currentSort.by}
            onChange={(e) => handleSortChange(e.target.value)}
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>

          {/* Sort Direction */}
          <button
            onClick={() => onSortChange(currentSort.by, currentSort.direction === 'asc' ? 'desc' : 'asc')}
            className="flex items-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            {currentSort.direction === 'asc' ? (
              <SortAsc className="h-4 w-4" />
            ) : (
              <SortDesc className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* View Toggle */}
        {showViewToggle && onViewChange && (
          <div className="flex items-center rounded-md border border-gray-300 bg-white">
            <button
              onClick={() => onViewChange('grid')}
              className={`flex items-center px-3 py-2 text-sm font-medium ${
                currentView === 'grid'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => onViewChange('list')}
              className={`flex items-center px-3 py-2 text-sm font-medium ${
                currentView === 'list'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Active Filters Display */}
      {selectedCategories.length > 0 && (
        <div className="border-t border-gray-200 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-600">Active filters:</span>
            {selectedCategories.map((categoryId) => {
              const category = categories.find(c => c.id === categoryId)
              return category ? (
                <span
                  key={categoryId}
                  className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800"
                >
                  {category.label}
                  <button
                    onClick={() => handleCategoryToggle(categoryId)}
                    className="hover:text-blue-600"
                  >
                    ×
                  </button>
                </span>
              ) : null
            })}
          </div>
        </div>
      )}
    </div>
  )
}