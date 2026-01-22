'use client'

import { motion } from 'framer-motion'
import { Filter, Grid, LayoutGrid } from 'lucide-react'

interface TestimonialFilterProps {
  programs: string[]
  selectedProgram: string
  onProgramChange: (program: string) => void
  viewMode: 'grid' | 'carousel'
  onViewModeChange: (mode: 'grid' | 'carousel') => void
}

export default function TestimonialFilter({
  programs,
  selectedProgram,
  onProgramChange,
  viewMode,
  onViewModeChange
}: TestimonialFilterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
    >
      {/* Filter by Program */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Filter by program:</span>
        </div>
        <select
          value={selectedProgram}
          onChange={(e) => onProgramChange(e.target.value)}
          className="rounded-md border-gray-300 py-2 pl-3 pr-10 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        >
          <option value="">All Programs</option>
          {programs.map((program) => (
            <option key={program} value={program}>
              {program}
            </option>
          ))}
        </select>
      </div>

      {/* View Mode Toggle */}
      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => onViewModeChange('grid')}
          className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            viewMode === 'grid'
              ? 'bg-white text-primary-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Grid className="h-4 w-4" />
          Grid
        </button>
        <button
          onClick={() => onViewModeChange('carousel')}
          className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            viewMode === 'carousel'
              ? 'bg-white text-primary-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <LayoutGrid className="h-4 w-4" />
          Carousel
        </button>
      </div>
    </motion.div>
  )
}