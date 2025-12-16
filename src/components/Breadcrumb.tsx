'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'
import { motion } from 'framer-motion'
import { BaseComponentProps } from '@/types'

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps extends BaseComponentProps {
  items?: BreadcrumbItem[];
  showHome?: boolean;
}

/**
 * Breadcrumb navigation component that shows the current page hierarchy
 */
export default function Breadcrumb({ 
  items, 
  showHome = true, 
  className = '' 
}: BreadcrumbProps) {
  const pathname = usePathname()
  
  // Generate breadcrumb items from pathname if not provided
  const breadcrumbItems = items || generateBreadcrumbItems(pathname)
  
  // Don't show breadcrumbs on home page
  if (pathname === '/') {
    return null
  }

  const allItems = showHome 
    ? [{ label: 'Home', href: '/' }, ...breadcrumbItems]
    : breadcrumbItems

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-center space-x-2 text-sm text-gray-600 ${className}`}
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center space-x-2">
        {allItems.map((item, index) => (
          <li key={item.href} className="flex items-center">
            {index > 0 && (
              <ChevronRight className="h-4 w-4 text-gray-400 mx-2" />
            )}
            {index === 0 && showHome && (
              <Home className="h-4 w-4 mr-2" />
            )}
            {index === allItems.length - 1 ? (
              <span className="font-medium text-gray-900" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="hover:text-blue-600 transition-colors duration-200"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </motion.nav>
  )
}

/**
 * Generate breadcrumb items from pathname
 */
function generateBreadcrumbItems(pathname: string): BreadcrumbItem[] {
  const segments = pathname.split('/').filter(Boolean)
  
  return segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/')
    const label = formatSegmentLabel(segment)
    
    return { label, href }
  })
}

/**
 * Format URL segment into readable label
 */
function formatSegmentLabel(segment: string): string {
  return segment
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}