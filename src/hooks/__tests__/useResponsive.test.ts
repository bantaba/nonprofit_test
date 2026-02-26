/**
 * Unit Tests for useResponsive Hook
 * Validates: Requirements 6.1, 6.2
 */

import { renderHook, act, cleanup } from '@testing-library/react'
import { useResponsive, useResponsiveValue } from '../useResponsive'

// Mock window.innerWidth
const setWindowWidth = (width: number) => {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width
  })
  window.dispatchEvent(new Event('resize'))
}

describe('useResponsive Hook', () => {
  afterEach(() => {
    cleanup()
  })

  describe('Breakpoint Detection', () => {
    test('detects mobile viewport (< 640px)', () => {
      setWindowWidth(500)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.isMobile).toBe(true)
      expect(result.current.isTablet).toBe(false)
      expect(result.current.isDesktop).toBe(false)
    })

    test('detects tablet viewport (640px - 1023px)', () => {
      setWindowWidth(800)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.isMobile).toBe(false)
      expect(result.current.isTablet).toBe(true)
      expect(result.current.isDesktop).toBe(false)
    })

    test('detects desktop viewport (>= 1024px)', () => {
      setWindowWidth(1200)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.isMobile).toBe(false)
      expect(result.current.isTablet).toBe(false)
      expect(result.current.isDesktop).toBe(true)
    })

    test('detects large desktop viewport (>= 1280px)', () => {
      setWindowWidth(1400)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.isLargeDesktop).toBe(true)
    })
  })

  describe('Breakpoint State', () => {
    test('sets correct breakpoint flags for small screen', () => {
      setWindowWidth(500)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.xs).toBe(true)
      expect(result.current.sm).toBe(false)
      expect(result.current.md).toBe(false)
      expect(result.current.lg).toBe(false)
    })

    test('sets correct breakpoint flags for medium screen', () => {
      setWindowWidth(800)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.xs).toBe(true)
      expect(result.current.sm).toBe(true)
      expect(result.current.md).toBe(true)
      expect(result.current.lg).toBe(false)
    })

    test('sets correct breakpoint flags for large screen', () => {
      setWindowWidth(1400)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.xs).toBe(true)
      expect(result.current.sm).toBe(true)
      expect(result.current.md).toBe(true)
      expect(result.current.lg).toBe(true)
      expect(result.current.xl).toBe(true)
    })
  })

  describe('getCurrentBreakpoint', () => {
    test('returns xs for small screens', () => {
      setWindowWidth(400)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.getCurrentBreakpoint()).toBe('xs')
    })

    test('returns md for medium screens', () => {
      setWindowWidth(800)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.getCurrentBreakpoint()).toBe('md')
    })

    test('returns xl for extra large screens', () => {
      setWindowWidth(1400)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.getCurrentBreakpoint()).toBe('xl')
    })

    test('returns 3xl for very large screens', () => {
      setWindowWidth(2000)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.getCurrentBreakpoint()).toBe('3xl')
    })
  })

  describe('isAtLeast', () => {
    test('returns true when at or above breakpoint', () => {
      setWindowWidth(1200)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.isAtLeast('sm')).toBe(true)
      expect(result.current.isAtLeast('md')).toBe(true)
      expect(result.current.isAtLeast('lg')).toBe(true)
    })

    test('returns false when below breakpoint', () => {
      setWindowWidth(1200)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.isAtLeast('xl')).toBe(true)
      expect(result.current.isAtLeast('2xl')).toBe(false)
    })
  })

  describe('isAtMost', () => {
    test('returns true when at or below breakpoint', () => {
      setWindowWidth(800)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.isAtMost('md')).toBe(true)
      expect(result.current.isAtMost('lg')).toBe(true)
      expect(result.current.isAtMost('xl')).toBe(true)
    })

    test('returns false when above breakpoint', () => {
      setWindowWidth(800)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.isAtMost('sm')).toBe(false)
      expect(result.current.isAtMost('xs')).toBe(false)
    })
  })

  describe('Resize Handling', () => {
    test('updates breakpoints on window resize', () => {
      setWindowWidth(500)

      const { result } = renderHook(() => useResponsive())

      expect(result.current.isMobile).toBe(true)

      act(() => {
        setWindowWidth(1200)
      })

      expect(result.current.isMobile).toBe(false)
      expect(result.current.isDesktop).toBe(true)
    })
  })
})

describe('useResponsiveValue Hook', () => {
  afterEach(() => {
    cleanup()
  })

  describe('Value Selection', () => {
    test('returns value for current breakpoint', () => {
      setWindowWidth(800)

      const { result } = renderHook(() => 
        useResponsiveValue({ xs: 1, sm: 2, md: 3, lg: 4 })
      )

      expect(result.current).toBe(3)
    })

    test('falls back to smaller breakpoint value', () => {
      setWindowWidth(1200)

      const { result } = renderHook(() => 
        useResponsiveValue({ xs: 1, sm: 2, md: 3 })
      )

      expect(result.current).toBe(3)
    })

    test('returns undefined when no matching value', () => {
      setWindowWidth(500)

      const { result } = renderHook(() => 
        useResponsiveValue({ lg: 4, xl: 5 })
      )

      expect(result.current).toBeUndefined()
    })

    test('handles different value types', () => {
      setWindowWidth(800)

      const { result } = renderHook(() => 
        useResponsiveValue({ xs: 'small', md: 'medium', lg: 'large' })
      )

      expect(result.current).toBe('medium')
    })
  })
})
