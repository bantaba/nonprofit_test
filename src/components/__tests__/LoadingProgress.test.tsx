/**
 * Unit Tests for LoadingProgress Component
 * Validates: Requirements 6.1, 6.2
 */

import { render, screen, waitFor, cleanup } from '@testing-library/react'
import LoadingProgress from '../LoadingProgress'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/test-path')
}))

const { usePathname } = require('next/navigation')

describe('LoadingProgress Component', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    cleanup()
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })

  describe('Rendering', () => {
    test('renders loading indicator on mount', () => {
      render(<LoadingProgress />)

      // Progress bar should be in the document
      const progressBar = document.querySelector('.fixed.top-0')
      expect(progressBar).toBeInTheDocument()
    })

    test('shows progress animation', async () => {
      render(<LoadingProgress />)

      // Fast-forward timers to see progress
      jest.advanceTimersByTime(100)

      const progressBar = document.querySelector('.bg-gradient-to-r')
      expect(progressBar).toBeInTheDocument()
    })
  })

  describe('Progress Behavior', () => {
    test('completes loading after timeout', async () => {
      const { container } = render(<LoadingProgress />)

      // Fast-forward past completion time
      jest.advanceTimersByTime(600)

      // Progress should complete and disappear
      await waitFor(() => {
        const progressBar = container.querySelector('.fixed.top-0')
        expect(progressBar).not.toBeInTheDocument()
      })
    })

    test('resets on pathname change', () => {
      const { rerender } = render(<LoadingProgress />)

      // Change pathname
      usePathname.mockReturnValue('/new-path')
      rerender(<LoadingProgress />)

      // Should show loading again
      const progressBar = document.querySelector('.fixed.top-0')
      expect(progressBar).toBeInTheDocument()
    })
  })

  describe('Styling', () => {
    test('has fixed positioning at top', () => {
      render(<LoadingProgress />)

      const progressBar = document.querySelector('.fixed.top-0')
      expect(progressBar).toHaveClass('fixed', 'top-0', 'left-0', 'right-0')
    })

    test('has gradient background', () => {
      render(<LoadingProgress />)

      const progressBar = document.querySelector('.bg-gradient-to-r')
      expect(progressBar).toHaveClass('from-blue-500', 'to-purple-600')
    })

    test('has high z-index for visibility', () => {
      render(<LoadingProgress />)

      const progressBar = document.querySelector('.fixed.top-0')
      expect(progressBar).toHaveClass('z-50')
    })
  })
})
