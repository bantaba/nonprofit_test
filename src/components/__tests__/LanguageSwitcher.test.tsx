/**
 * Unit Tests for LanguageSwitcher Component
 * Validates: Requirements 6.1, 6.2
 */

import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import LanguageSwitcher from '../LanguageSwitcher'

// Mock next/navigation
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    prefetch: jest.fn()
  }),
  usePathname: jest.fn()
}))

const { usePathname } = require('next/navigation')

describe('LanguageSwitcher Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  describe('Rendering', () => {
    test('renders language switcher button', () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      expect(button).toBeInTheDocument()
    })

    test('displays current language', () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      // Default locale is 'en' from mock
      expect(screen.getByText('English')).toBeInTheDocument()
    })

    test('shows language dropdown when clicked', async () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(screen.getByRole('menu')).toBeInTheDocument()
      })
    })
  })

  describe('Language Options', () => {
    test('displays all available languages', async () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(screen.getByText('English')).toBeInTheDocument()
        expect(screen.getByText('العربية')).toBeInTheDocument()
        expect(screen.getByText('Français')).toBeInTheDocument()
      })
    })

    test('shows language flags', async () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(screen.getByText('🇺🇸')).toBeInTheDocument()
        expect(screen.getByText('🇸🇦')).toBeInTheDocument()
        expect(screen.getByText('🇫🇷')).toBeInTheDocument()
      })
    })

    test('highlights current language', async () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        const englishOption = screen.getAllByText('English')[1].closest('button')
        expect(englishOption).toHaveClass('bg-gray-100')
      })
    })
  })

  describe('Language Switching', () => {
    test('switches to French', async () => {
      usePathname.mockReturnValue('/en/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        const frenchOption = screen.getByText('Français').closest('button')
        fireEvent.click(frenchOption!)
      })

      expect(mockPush).toHaveBeenCalledWith('/fr/programs')
    })

    test('switches to Arabic', async () => {
      usePathname.mockReturnValue('/en/about')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        const arabicOption = screen.getByText('العربية').closest('button')
        fireEvent.click(arabicOption!)
      })

      expect(mockPush).toHaveBeenCalledWith('/ar/about')
    })

    test('handles root path correctly', async () => {
      usePathname.mockReturnValue('/en')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        const frenchOption = screen.getByText('Français').closest('button')
        fireEvent.click(frenchOption!)
      })

      expect(mockPush).toHaveBeenCalledWith('/fr/')
    })

    test('closes dropdown after language selection', async () => {
      usePathname.mockReturnValue('/en/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(screen.getByRole('menu')).toBeInTheDocument()
      })

      const frenchOption = screen.getByText('Français').closest('button')
      fireEvent.click(frenchOption!)

      await waitFor(() => {
        expect(screen.queryByRole('menu')).not.toBeInTheDocument()
      })
    })
  })

  describe('Accessibility', () => {
    test('button has proper ARIA attributes', () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      expect(button).toHaveAttribute('aria-expanded', 'false')
      expect(button).toHaveAttribute('aria-haspopup', 'true')
    })

    test('updates aria-expanded when opened', async () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(button).toHaveAttribute('aria-expanded', 'true')
      })
    })

    test('menu has proper role and orientation', async () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        const menu = screen.getByRole('menu')
        expect(menu).toHaveAttribute('aria-orientation', 'vertical')
      })
    })

    test('menu items have menuitem role', async () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        const menuItems = screen.getAllByRole('menuitem')
        expect(menuItems).toHaveLength(3)
      })
    })
  })

  describe('Backdrop Interaction', () => {
    test('closes dropdown when clicking backdrop', async () => {
      usePathname.mockReturnValue('/programs')

      render(<LanguageSwitcher />)

      const button = screen.getByRole('button', { name: /language/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(screen.getByRole('menu')).toBeInTheDocument()
      })

      // Click backdrop (the fixed overlay)
      const backdrop = document.querySelector('.fixed.inset-0')
      if (backdrop) {
        fireEvent.click(backdrop)
      }

      await waitFor(() => {
        expect(screen.queryByRole('menu')).not.toBeInTheDocument()
      })
    })
  })
})
