/**
 * Unit Tests for Utility Functions
 * Validates: Requirements 6.1, 6.2
 */

import { 
  cn, 
  formatPhoneNumber, 
  focusStyles, 
  transitionStyles,
  animationVariants,
  buttonVariants,
  buttonSizes,
  breakpoints,
  spacing,
  fluidTypography,
  gridCols
} from '../utils'

describe('Utility Functions', () => {
  describe('cn - Class Name Merger', () => {
    test('merges multiple class names', () => {
      const result = cn('text-red-500', 'bg-blue-500')
      expect(result).toContain('text-red-500')
      expect(result).toContain('bg-blue-500')
    })

    test('handles conditional classes', () => {
      const result = cn('base-class', true && 'conditional-class', false && 'hidden-class')
      expect(result).toContain('base-class')
      expect(result).toContain('conditional-class')
      expect(result).not.toContain('hidden-class')
    })

    test('handles Tailwind class conflicts with proper precedence', () => {
      const result = cn('p-4', 'p-8')
      // twMerge should keep only the last padding class
      expect(result).toBe('p-8')
    })

    test('handles empty inputs', () => {
      const result = cn()
      expect(result).toBe('')
    })

    test('handles undefined and null values', () => {
      const result = cn('text-red-500', undefined, null, 'bg-blue-500')
      expect(result).toContain('text-red-500')
      expect(result).toContain('bg-blue-500')
    })
  })

  describe('formatPhoneNumber', () => {
    test('formats 10-digit US phone number', () => {
      expect(formatPhoneNumber('1234567890')).toBe('(123) 456-7890')
    })

    test('formats phone number with existing formatting', () => {
      expect(formatPhoneNumber('(123) 456-7890')).toBe('(123) 456-7890')
    })

    test('handles phone number with dashes', () => {
      expect(formatPhoneNumber('123-456-7890')).toBe('(123) 456-7890')
    })

    test('returns original string for invalid format', () => {
      expect(formatPhoneNumber('12345')).toBe('12345')
    })

    test('handles phone number with spaces', () => {
      expect(formatPhoneNumber('123 456 7890')).toBe('(123) 456-7890')
    })

    test('handles phone number with country code', () => {
      expect(formatPhoneNumber('+11234567890')).toBe('(123) 456-7890')
    })
  })

  describe('focusStyles', () => {
    test('generates default focus styles', () => {
      const result = focusStyles()
      expect(result).toContain('focus-visible:outline')
      expect(result).toContain('focus-visible:outline-2')
      expect(result).toContain('focus-visible:outline-offset-2')
      expect(result).toContain('primary-600')
    })

    test('generates focus styles with custom color', () => {
      const result = focusStyles('red-500')
      expect(result).toContain('red-500')
    })
  })

  describe('transitionStyles', () => {
    test('generates default transition styles', () => {
      const result = transitionStyles()
      expect(result).toContain('transition-all')
      expect(result).toContain('duration-200')
      expect(result).toContain('ease-in-out')
    })

    test('generates transition styles for specific properties', () => {
      const result = transitionStyles(['opacity', 'transform'])
      expect(result).toContain('transition-opacity-transform')
    })
  })

  describe('Animation Variants', () => {
    test('fadeInUp variant has correct structure', () => {
      expect(animationVariants.fadeInUp).toHaveProperty('initial')
      expect(animationVariants.fadeInUp).toHaveProperty('animate')
      expect(animationVariants.fadeInUp).toHaveProperty('transition')
      expect(animationVariants.fadeInUp.initial).toEqual({ opacity: 0, y: 20 })
      expect(animationVariants.fadeInUp.animate).toEqual({ opacity: 1, y: 0 })
    })

    test('fadeInLeft variant has correct structure', () => {
      expect(animationVariants.fadeInLeft.initial).toEqual({ opacity: 0, x: -20 })
      expect(animationVariants.fadeInLeft.animate).toEqual({ opacity: 1, x: 0 })
    })

    test('fadeInRight variant has correct structure', () => {
      expect(animationVariants.fadeInRight.initial).toEqual({ opacity: 0, x: 20 })
      expect(animationVariants.fadeInRight.animate).toEqual({ opacity: 1, x: 0 })
    })

    test('staggerContainer has transition configuration', () => {
      expect(animationVariants.staggerContainer.animate.transition).toHaveProperty('staggerChildren')
    })
  })

  describe('Button Variants', () => {
    test('primary button variant includes correct classes', () => {
      expect(buttonVariants.primary).toContain('bg-primary-600')
      expect(buttonVariants.primary).toContain('text-white')
      expect(buttonVariants.primary).toContain('hover:bg-primary-500')
    })

    test('secondary button variant includes correct classes', () => {
      expect(buttonVariants.secondary).toContain('bg-gray-600')
      expect(buttonVariants.secondary).toContain('text-white')
    })

    test('outline button variant includes correct classes', () => {
      expect(buttonVariants.outline).toContain('border')
      expect(buttonVariants.outline).toContain('text-primary-600')
    })

    test('ghost button variant includes correct classes', () => {
      expect(buttonVariants.ghost).toContain('text-primary-600')
      expect(buttonVariants.ghost).toContain('hover:bg-primary-50')
    })
  })

  describe('Button Sizes', () => {
    test('all button sizes are defined', () => {
      expect(buttonSizes.sm).toBeDefined()
      expect(buttonSizes.md).toBeDefined()
      expect(buttonSizes.lg).toBeDefined()
    })

    test('button sizes include padding and text size', () => {
      expect(buttonSizes.sm).toContain('px-')
      expect(buttonSizes.sm).toContain('py-')
      expect(buttonSizes.sm).toContain('text-')
    })
  })

  describe('Breakpoints', () => {
    test('all standard breakpoints are defined', () => {
      expect(breakpoints.xs).toBe('475px')
      expect(breakpoints.sm).toBe('640px')
      expect(breakpoints.md).toBe('768px')
      expect(breakpoints.lg).toBe('1024px')
      expect(breakpoints.xl).toBe('1280px')
      expect(breakpoints['2xl']).toBe('1536px')
      expect(breakpoints['3xl']).toBe('1920px')
    })
  })

  describe('Spacing Utilities', () => {
    test('section spacing variants are defined', () => {
      expect(spacing.section.sm).toBeDefined()
      expect(spacing.section.md).toBeDefined()
      expect(spacing.section.lg).toBeDefined()
      expect(spacing.section.xl).toBeDefined()
    })

    test('container spacing variants are defined', () => {
      expect(spacing.container.sm).toBeDefined()
      expect(spacing.container.md).toBeDefined()
      expect(spacing.container.lg).toBeDefined()
      expect(spacing.container.xl).toBeDefined()
      expect(spacing.container.full).toBeDefined()
    })

    test('spacing includes responsive classes', () => {
      expect(spacing.section.lg).toContain('sm:')
      expect(spacing.section.lg).toContain('lg:')
    })
  })

  describe('Fluid Typography', () => {
    test('all typography sizes are defined', () => {
      expect(fluidTypography.xs).toBeDefined()
      expect(fluidTypography.sm).toBeDefined()
      expect(fluidTypography.base).toBeDefined()
      expect(fluidTypography.lg).toBeDefined()
      expect(fluidTypography.xl).toBeDefined()
      expect(fluidTypography['2xl']).toBeDefined()
      expect(fluidTypography['3xl']).toBeDefined()
      expect(fluidTypography['4xl']).toBeDefined()
      expect(fluidTypography['5xl']).toBeDefined()
    })

    test('typography includes responsive variants', () => {
      expect(fluidTypography['3xl']).toContain('sm:')
      expect(fluidTypography['3xl']).toContain('lg:')
    })
  })

  describe('Grid Columns', () => {
    test('responsive grid patterns are defined', () => {
      expect(gridCols.responsive['1-2-3']).toBeDefined()
      expect(gridCols.responsive['1-2-4']).toBeDefined()
      expect(gridCols.responsive['1-3']).toBeDefined()
      expect(gridCols.responsive['2-4']).toBeDefined()
      expect(gridCols.responsive.auto).toBeDefined()
    })

    test('grid patterns include responsive breakpoints', () => {
      expect(gridCols.responsive['1-2-3']).toContain('sm:')
      expect(gridCols.responsive['1-2-3']).toContain('lg:')
    })
  })
})
