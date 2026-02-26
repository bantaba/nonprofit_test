/**
 * Unit Tests for AccessibilityMenu Component
 * Validates: Requirements 6.1, 6.2
 */

import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import AccessibilityMenu from '../AccessibilityMenu'

// Mock the hooks
jest.mock('@/hooks/useAccessibility', () => ({
  useAccessibility: jest.fn(() => ({
    preferences: {
      highContrast: false,
      reducedMotion: false,
      fontSize: 'normal'
    },
    isLoaded: true,
    toggleHighContrast: jest.fn(),
    toggleReducedMotion: jest.fn(),
    setFontSize: jest.fn(),
    resetPreferences: jest.fn()
  }))
}))

jest.mock('@/hooks/useKeyboardNavigation', () => ({
  useKeyboardNavigation: jest.fn(),
  useFocusTrap: jest.fn()
}))

const { useAccessibility } = require('@/hooks/useAccessibility')

describe('AccessibilityMenu Component', () => {
  afterEach(() => {
    cleanup()
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    test('renders accessibility button', () => {
      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      expect(button).toBeInTheDocument()
    })

    test('does not render when not loaded', () => {
      useAccessibility.mockReturnValue({
        preferences: {},
        isLoaded: false,
        toggleHighContrast: jest.fn(),
        toggleReducedMotion: jest.fn(),
        setFontSize: jest.fn(),
        resetPreferences: jest.fn()
      })

      const { container } = render(<AccessibilityMenu />)

      expect(container.firstChild).toBeNull()
    })

    test('opens menu when button clicked', async () => {
      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument()
      })
    })
  })

  describe('Menu Content', () => {
    test('displays all accessibility options', async () => {
      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(screen.getByText('High Contrast Mode')).toBeInTheDocument()
        expect(screen.getByText('Reduced Motion')).toBeInTheDocument()
        expect(screen.getByText('Font Size')).toBeInTheDocument()
      })
    })

    test('displays font size options', async () => {
      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(screen.getByText('Normal')).toBeInTheDocument()
        expect(screen.getByText('Large')).toBeInTheDocument()
        expect(screen.getByText('Extra Large')).toBeInTheDocument()
      })
    })

    test('displays reset button', async () => {
      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(screen.getByText('Reset to Defaults')).toBeInTheDocument()
      })
    })
  })

  describe('Interactions', () => {
    test('calls toggleHighContrast when high contrast button clicked', async () => {
      const mockToggle = jest.fn()
      useAccessibility.mockReturnValue({
        preferences: { highContrast: false, reducedMotion: false, fontSize: 'normal' },
        isLoaded: true,
        toggleHighContrast: mockToggle,
        toggleReducedMotion: jest.fn(),
        setFontSize: jest.fn(),
        resetPreferences: jest.fn()
      })

      render(<AccessibilityMenu />)

      const openButton = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(openButton)

      await waitFor(() => {
        const highContrastButton = screen.getByRole('button', { name: /high contrast mode/i })
        fireEvent.click(highContrastButton)
      })

      expect(mockToggle).toHaveBeenCalled()
    })

    test('calls toggleReducedMotion when reduced motion button clicked', async () => {
      const mockToggle = jest.fn()
      useAccessibility.mockReturnValue({
        preferences: { highContrast: false, reducedMotion: false, fontSize: 'normal' },
        isLoaded: true,
        toggleHighContrast: jest.fn(),
        toggleReducedMotion: mockToggle,
        setFontSize: jest.fn(),
        resetPreferences: jest.fn()
      })

      render(<AccessibilityMenu />)

      const openButton = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(openButton)

      await waitFor(() => {
        const reducedMotionButton = screen.getByRole('button', { name: /reduced motion/i })
        fireEvent.click(reducedMotionButton)
      })

      expect(mockToggle).toHaveBeenCalled()
    })

    test('calls setFontSize when font size option selected', async () => {
      const mockSetFontSize = jest.fn()
      useAccessibility.mockReturnValue({
        preferences: { highContrast: false, reducedMotion: false, fontSize: 'normal' },
        isLoaded: true,
        toggleHighContrast: jest.fn(),
        toggleReducedMotion: jest.fn(),
        setFontSize: mockSetFontSize,
        resetPreferences: jest.fn()
      })

      render(<AccessibilityMenu />)

      const openButton = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(openButton)

      await waitFor(() => {
        const largeButton = screen.getByRole('radio', { name: /large 125% larger text/i })
        fireEvent.click(largeButton)
      })

      expect(mockSetFontSize).toHaveBeenCalledWith('large')
    })

    test('calls resetPreferences when reset button clicked', async () => {
      const mockReset = jest.fn()
      useAccessibility.mockReturnValue({
        preferences: { highContrast: true, reducedMotion: true, fontSize: 'large' },
        isLoaded: true,
        toggleHighContrast: jest.fn(),
        toggleReducedMotion: jest.fn(),
        setFontSize: jest.fn(),
        resetPreferences: mockReset
      })

      render(<AccessibilityMenu />)

      const openButton = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(openButton)

      await waitFor(() => {
        const resetButton = screen.getByText('Reset to Defaults')
        fireEvent.click(resetButton)
      })

      expect(mockReset).toHaveBeenCalled()
    })

    test('closes menu when close button clicked', async () => {
      render(<AccessibilityMenu />)

      const openButton = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(openButton)

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument()
      })

      const closeButton = screen.getByRole('button', { name: /close accessibility menu/i })
      fireEvent.click(closeButton)

      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
    })

    test('closes menu when backdrop clicked', async () => {
      render(<AccessibilityMenu />)

      const openButton = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(openButton)

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument()
      })

      const backdrop = document.querySelector('.fixed.inset-0.bg-black\\/50')
      if (backdrop) {
        fireEvent.click(backdrop)
      }

      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
    })
  })

  describe('Accessibility', () => {
    test('button has proper ARIA attributes', () => {
      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      expect(button).toHaveAttribute('aria-expanded', 'false')
      expect(button).toHaveAttribute('aria-controls', 'accessibility-menu')
    })

    test('updates aria-expanded when menu opens', async () => {
      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(button).toHaveAttribute('aria-expanded', 'true')
      })
    })

    test('menu has proper dialog role and attributes', async () => {
      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(button)

      await waitFor(() => {
        const dialog = screen.getByRole('dialog')
        expect(dialog).toHaveAttribute('aria-modal', 'true')
        expect(dialog).toHaveAttribute('aria-labelledby', 'accessibility-menu-title')
      })
    })

    test('toggle buttons have aria-pressed attribute', async () => {
      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(button)

      await waitFor(() => {
        const highContrastButton = screen.getByRole('button', { name: /high contrast mode/i })
        expect(highContrastButton).toHaveAttribute('aria-pressed')
      })
    })

    test('font size options have radio role', async () => {
      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(button)

      await waitFor(() => {
        const radioGroup = screen.getByRole('radiogroup')
        expect(radioGroup).toBeInTheDocument()
        
        const radios = screen.getAllByRole('radio')
        expect(radios).toHaveLength(3)
      })
    })
  })

  describe('Visual Feedback', () => {
    test('shows check icon when high contrast is enabled', async () => {
      useAccessibility.mockReturnValue({
        preferences: { highContrast: true, reducedMotion: false, fontSize: 'normal' },
        isLoaded: true,
        toggleHighContrast: jest.fn(),
        toggleReducedMotion: jest.fn(),
        setFontSize: jest.fn(),
        resetPreferences: jest.fn()
      })

      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(button)

      await waitFor(() => {
        const highContrastButton = screen.getByRole('button', { name: /high contrast mode/i })
        expect(highContrastButton).toHaveAttribute('aria-pressed', 'true')
      })
    })

    test('highlights selected font size', async () => {
      useAccessibility.mockReturnValue({
        preferences: { highContrast: false, reducedMotion: false, fontSize: 'large' },
        isLoaded: true,
        toggleHighContrast: jest.fn(),
        toggleReducedMotion: jest.fn(),
        setFontSize: jest.fn(),
        resetPreferences: jest.fn()
      })

      render(<AccessibilityMenu />)

      const button = screen.getByRole('button', { name: /open accessibility menu/i })
      fireEvent.click(button)

      await waitFor(() => {
        const largeOption = screen.getByRole('radio', { name: /large 125% larger text/i })
        expect(largeOption).toHaveAttribute('aria-checked', 'true')
      })
    })
  })
})
