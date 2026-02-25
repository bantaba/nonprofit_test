/**
 * Performance optimization utilities for the Modern React System
 * Implements strategies for image optimization, lazy loading, and code splitting
 */

import { ComponentType } from 'react'

/**
 * Image optimization configuration for Next.js Image component
 */
export const imageConfig = {
  // Responsive image sizes for different viewports
  sizes: {
    mobile: '(max-width: 640px) 100vw',
    tablet: '(max-width: 1024px) 50vw',
    desktop: '(max-width: 1280px) 33vw',
    default: '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  },
  
  // Quality settings for different use cases
  quality: {
    thumbnail: 60,
    standard: 75,
    high: 85,
    hero: 90,
  },
  
  // Common aspect ratios
  aspectRatios: {
    square: '1/1',
    landscape: '16/9',
    portrait: '3/4',
    wide: '21/9',
  },
}

/**
 * Generate responsive image sizes string based on breakpoints
 */
export function generateImageSizes(config: {
  mobile?: string
  tablet?: string
  desktop?: string
}): string {
  const { mobile = '100vw', tablet = '50vw', desktop = '33vw' } = config
  return `(max-width: 640px) ${mobile}, (max-width: 1024px) ${tablet}, ${desktop}`
}

/**
 * Preload critical resources
 */
export function preloadCriticalResources(resources: Array<{
  href: string
  as: 'image' | 'font' | 'script' | 'style'
  type?: string
  crossOrigin?: 'anonymous' | 'use-credentials'
}>) {
  if (typeof window === 'undefined') return

  resources.forEach(({ href, as, type, crossOrigin }) => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.href = href
    link.as = as
    if (type) link.type = type
    if (crossOrigin) link.crossOrigin = crossOrigin
    document.head.appendChild(link)
  })
}

/**
 * Lazy load component with custom loading state
 */
export function lazyLoadComponent<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  options?: {
    ssr?: boolean
    loading?: ComponentType
  }
) {
  return importFunc
}

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Debounce function for performance optimization
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }
    
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Throttle function for performance optimization
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * Intersection Observer hook for lazy loading
 */
export function createIntersectionObserver(
  callback: IntersectionObserverCallback,
  options?: IntersectionObserverInit
): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null
  }
  
  return new IntersectionObserver(callback, {
    rootMargin: '50px',
    threshold: 0.01,
    ...options,
  })
}

/**
 * Performance metrics tracking
 */
export const performanceMetrics = {
  /**
   * Measure First Contentful Paint (FCP)
   */
  measureFCP: () => {
    if (typeof window === 'undefined') return null
    
    const perfEntries = performance.getEntriesByType('paint')
    const fcpEntry = perfEntries.find(entry => entry.name === 'first-contentful-paint')
    return fcpEntry ? fcpEntry.startTime : null
  },
  
  /**
   * Measure Largest Contentful Paint (LCP)
   */
  measureLCP: (callback: (value: number) => void) => {
    if (typeof window === 'undefined') return
    
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries()
      const lastEntry = entries[entries.length - 1] as any
      callback(lastEntry.renderTime || lastEntry.loadTime)
    })
    
    observer.observe({ entryTypes: ['largest-contentful-paint'] })
  },
  
  /**
   * Measure Cumulative Layout Shift (CLS)
   */
  measureCLS: (callback: (value: number) => void) => {
    if (typeof window === 'undefined') return
    
    let clsValue = 0
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as any[]) {
        if (!entry.hadRecentInput) {
          clsValue += entry.value
          callback(clsValue)
        }
      }
    })
    
    observer.observe({ entryTypes: ['layout-shift'] })
  },
}

/**
 * Bundle size optimization helpers
 */
export const bundleOptimization = {
  /**
   * Check if code splitting is supported
   */
  supportsCodeSplitting: () => {
    return typeof window !== 'undefined' && 'import' in window
  },
  
  /**
   * Prefetch route for faster navigation
   */
  prefetchRoute: (route: string) => {
    if (typeof window === 'undefined') return
    
    const link = document.createElement('link')
    link.rel = 'prefetch'
    link.href = route
    document.head.appendChild(link)
  },
}
