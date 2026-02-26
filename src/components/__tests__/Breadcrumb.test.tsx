/**
 * Unit Tests for Breadcrumb Component
 * Validates: Requirements 6.1, 6.2
 */

import { render, screen, cleanup } from '@testing-library/react'
import Breadcrumb from '../Breadcrumb'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  usePathname: jest.fn()
}))

const { usePathname } = require('next/navigation')

describe('Breadcrumb Component', () => {
  afterEach(() => {
    cleanup()
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    test('renders breadcrumb navigation', () => {
      usePathname.mockReturnValue('/programs/education')

      render(<Breadcrumb />)

      const nav = screen.getByRole('navigation', { name: /breadcrumb/i })
      expect(nav).toBeInTheDocument()
    })

    test('renders home link when showHome is true', () => {
      usePathname.mockReturnValue('/programs')

      render(<Breadcrumb showHome={true} />)

      expect(screen.getByText('Home')).toBeInTheDocument()
    })

    test('hides home link when showHome is false', () => {
      usePathname.mockReturnValue('/programs')

      render(<Breadcrumb showHome={false} />)

      expect(screen.queryByText('Home')).not.toBeInTheDocument()
    })

    test('does not render on home page', () => {
      usePathname.mockReturnValue('/')

      const { container } = render(<Breadcrumb />)

      expect(container.firstChild).toBeNull()
    })
  })

  describe('Breadcrumb Generation', () => {
    test('generates breadcrumbs from pathname', () => {
      usePathname.mockReturnValue('/programs/education')

      render(<Breadcrumb />)

      expect(screen.getByText('Home')).toBeInTheDocument()
      expect(screen.getByText('Programs')).toBeInTheDocument()
      expect(screen.getByText('Education')).toBeInTheDocument()
    })

    test('formats segment labels correctly', () => {
      usePathname.mockReturnValue('/programs/job-training')

      render(<Breadcrumb />)

      expect(screen.getByText('Job Training')).toBeInTheDocument()
    })

    test('handles single segment path', () => {
      usePathname.mockReturnValue('/about')

      render(<Breadcrumb />)

      expect(screen.getByText('Home')).toBeInTheDocument()
      expect(screen.getByText('About')).toBeInTheDocument()
    })

    test('handles deep nested paths', () => {
      usePathname.mockReturnValue('/programs/education/scholarships')

      render(<Breadcrumb />)

      expect(screen.getByText('Home')).toBeInTheDocument()
      expect(screen.getByText('Programs')).toBeInTheDocument()
      expect(screen.getByText('Education')).toBeInTheDocument()
      expect(screen.getByText('Scholarships')).toBeInTheDocument()
    })
  })

  describe('Custom Items', () => {
    test('renders custom breadcrumb items', () => {
      usePathname.mockReturnValue('/custom')

      const customItems = [
        { label: 'Custom 1', href: '/custom1' },
        { label: 'Custom 2', href: '/custom2' }
      ]

      render(<Breadcrumb items={customItems} />)

      expect(screen.getByText('Custom 1')).toBeInTheDocument()
      expect(screen.getByText('Custom 2')).toBeInTheDocument()
    })

    test('custom items override pathname generation', () => {
      usePathname.mockReturnValue('/programs/education')

      const customItems = [
        { label: 'Override', href: '/override' }
      ]

      render(<Breadcrumb items={customItems} />)

      expect(screen.getByText('Override')).toBeInTheDocument()
      expect(screen.queryByText('Programs')).not.toBeInTheDocument()
    })
  })

  describe('Link Behavior', () => {
    test('all items except last are links', () => {
      usePathname.mockReturnValue('/programs/education')

      render(<Breadcrumb />)

      const homeLink = screen.getByText('Home').closest('a')
      const programsLink = screen.getByText('Programs').closest('a')
      const educationSpan = screen.getByText('Education')

      expect(homeLink).toHaveAttribute('href', '/')
      expect(programsLink).toHaveAttribute('href', '/programs')
      expect(educationSpan.tagName).toBe('SPAN')
    })

    test('last item has aria-current attribute', () => {
      usePathname.mockReturnValue('/programs/education')

      render(<Breadcrumb />)

      const lastItem = screen.getByText('Education')
      expect(lastItem).toHaveAttribute('aria-current', 'page')
    })

    test('links have correct href attributes', () => {
      usePathname.mockReturnValue('/programs/education/scholarships')

      render(<Breadcrumb />)

      const homeLink = screen.getByText('Home').closest('a')
      const programsLink = screen.getByText('Programs').closest('a')
      const educationLink = screen.getByText('Education').closest('a')

      expect(homeLink).toHaveAttribute('href', '/')
      expect(programsLink).toHaveAttribute('href', '/programs')
      expect(educationLink).toHaveAttribute('href', '/programs/education')
    })
  })

  describe('Accessibility', () => {
    test('has proper ARIA label', () => {
      usePathname.mockReturnValue('/programs')

      render(<Breadcrumb />)

      const nav = screen.getByRole('navigation', { name: /breadcrumb/i })
      expect(nav).toBeInTheDocument()
    })

    test('uses semantic list structure', () => {
      usePathname.mockReturnValue('/programs/education')

      render(<Breadcrumb />)

      const list = screen.getByRole('list')
      expect(list).toBeInTheDocument()
    })
  })

  describe('Styling', () => {
    test('applies custom className', () => {
      usePathname.mockReturnValue('/programs')

      const { container } = render(<Breadcrumb className="custom-class" />)

      expect(container.firstChild).toHaveClass('custom-class')
    })
  })
})
