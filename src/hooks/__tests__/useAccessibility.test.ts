/**
 * Unit Tests for useAccessibility Hook
 * Validates: Requirements 6.1, 6.2
 */

import { renderHook, act, cleanup } from '@testing-library/react'
import { useAccessibility } from '../useAccessibility'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    }
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

// Mock matchMedia
const createMatchMediaMock = (matches: boolean) => {
  return jest.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn()
  }))
}

describe('useAccessibility Hook', () => {
  beforeEach(() => {
    localStorageMock.clear()
    window.matchMedia = createMatchMediaMock(false)
  })

  afterEach(() => {
    cleanup()
  })

  describe('Initialization', () => {
    test('initializes with default preferences', () => {
      const { result } = renderHook(() => useAccessibility())

      expect(result.current.preferences).toEqual({
        highContrast: false,
        reducedMotion: false,
        fontSize: 'normal'
      })
    })

    test('loads preferences from localStorage', () => {
      const savedPreferences = {
        highContrast: true,
        reducedMotion: true,
        fontSize: 'large'
      }
      localStorageMock.setItem('accessibility-preferences', JSON.stringify(savedPreferences))

      const { result } = renderHook(() => useAccessibility())

      expect(result.current.preferences).toEqual(savedPreferences)
    })

    test('detects system reduced motion preference', () => {
      window.matchMedia = createMatchMediaMock(true)

      const { result } = renderHook(() => useAccessibility())

      expect(result.current.preferences.reducedMotion).toBe(true)
    })

    test('sets isLoaded to true after initialization', () => {
      const { result } = renderHook(() => useAccessibility())

      expect(result.current.isLoaded).toBe(true)
    })
  })

  describe('Toggle Functions', () => {
    test('toggleHighContrast changes high contrast setting', () => {
      const { result } = renderHook(() => useAccessibility())

      act(() => {
        result.current.toggleHighContrast()
      })

      expect(result.current.preferences.highContrast).toBe(true)

      act(() => {
        result.current.toggleHighContrast()
      })

      expect(result.current.preferences.highContrast).toBe(false)
    })

    test('toggleReducedMotion changes reduced motion setting', () => {
      const { result } = renderHook(() => useAccessibility())

      act(() => {
        result.current.toggleReducedMotion()
      })

      expect(result.current.preferences.reducedMotion).toBe(true)

      act(() => {
        result.current.toggleReducedMotion()
      })

      expect(result.current.preferences.reducedMotion).toBe(false)
    })

    test('setFontSize changes font size setting', () => {
      const { result } = renderHook(() => useAccessibility())

      act(() => {
        result.current.setFontSize('large')
      })

      expect(result.current.preferences.fontSize).toBe('large')

      act(() => {
        result.current.setFontSize('x-large')
      })

      expect(result.current.preferences.fontSize).toBe('x-large')
    })
  })

  describe('Reset Functionality', () => {
    test('resetPreferences restores default values', () => {
      const { result } = renderHook(() => useAccessibility())

      act(() => {
        result.current.toggleHighContrast()
        result.current.setFontSize('large')
      })

      expect(result.current.preferences.highContrast).toBe(true)
      expect(result.current.preferences.fontSize).toBe('large')

      act(() => {
        result.current.resetPreferences()
      })

      expect(result.current.preferences).toEqual({
        highContrast: false,
        reducedMotion: false,
        fontSize: 'normal'
      })
    })

    test('resetPreferences removes localStorage entry', () => {
      const { result } = renderHook(() => useAccessibility())

      act(() => {
        result.current.toggleHighContrast()
      })

      expect(localStorageMock.getItem('accessibility-preferences')).not.toBeNull()

      act(() => {
        result.current.resetPreferences()
      })

      expect(localStorageMock.getItem('accessibility-preferences')).toBeNull()
    })
  })

  describe('Persistence', () => {
    test('saves preferences to localStorage on change', () => {
      const { result } = renderHook(() => useAccessibility())

      act(() => {
        result.current.toggleHighContrast()
      })

      const saved = localStorageMock.getItem('accessibility-preferences')
      expect(saved).not.toBeNull()
      
      const parsed = JSON.parse(saved!)
      expect(parsed.highContrast).toBe(true)
    })
  })

  describe('Error Handling', () => {
    test('handles invalid localStorage data gracefully', () => {
      localStorageMock.setItem('accessibility-preferences', 'invalid json')

      const { result } = renderHook(() => useAccessibility())

      // Should fall back to defaults
      expect(result.current.preferences).toEqual({
        highContrast: false,
        reducedMotion: false,
        fontSize: 'normal'
      })
    })
  })
})
