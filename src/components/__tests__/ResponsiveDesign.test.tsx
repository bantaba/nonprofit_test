/**
 * Property-Based Tests for Responsive Design
 * Feature: modern-react-rebuild, Property 2: Responsive design consistency
 * Validates: Requirements 1.3, 4.5
 */

import { render, cleanup } from '@testing-library/react'
import * as fc from 'fast-check'
import Navbar from '../Navbar'
import Hero from '../Hero'
import Footer from '../Footer'
import ProgramsPreview from '../ProgramsPreview'
import TestimonialsPreview from '../TestimonialsPreview'
import ContactForm from '../ContactForm'

// Mock next-intl
jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => 'en',
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}))

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    h1: ({ children, ...props }: any) => <h1 {...props}>{children}</h1>,
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}))

describe('Responsive Design Property-Based Tests', () => {
  // Store original window.innerWidth
  const originalInnerWidth = window.innerWidth
  const originalInnerHeight = window.innerHeight

  afterEach(() => {
    cleanup()
    // Restore original viewport size
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: originalInnerWidth,
    })
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: originalInnerHeight,
    })
  })

  /**
   * Helper function to set viewport size
   */
  const setViewportSize = (width: number, height: number = 800) => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: width,
    })
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: height,
    })
    window.dispatchEvent(new Event('resize'))
  }

  /**
   * Helper function to check if element has horizontal overflow
   */
  const hasHorizontalOverflow = (element: HTMLElement): boolean => {
    return element.scrollWidth > element.clientWidth
  }

  /**
   * Helper function to check if text is readable (not too small)
   */
  const hasReadableText = (element: HTMLElement): boolean => {
    const computedStyle = window.getComputedStyle(element)
    const fontSize = parseFloat(computedStyle.fontSize)
    // Minimum readable font size is typically 12px
    return fontSize >= 12
  }

  /**
   * Property 2: Responsive design consistency
   * For any viewport size between 320px and 2560px width, all content should 
   * remain accessible and visually appropriate
   */
  test('Property 2: Navbar remains accessible across all viewport sizes', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 2560 }),
        fc.integer({ min: 600, max: 1200 }),
        (width, height) => {
          setViewportSize(width, height)
          
          const { container, unmount } = render(<Navbar />)
          
          // Verify navbar renders without errors
          expect(container.querySelector('header')).toBeInTheDocument()
          
          // Check for horizontal overflow
          const header = container.querySelector('header') as HTMLElement
          expect(hasHorizontalOverflow(header)).toBe(false)
          
          // Verify navigation is accessible (either desktop nav or mobile menu button)
          const desktopNav = container.querySelector('[role="navigation"]')
          const mobileMenuButton = container.querySelector('[aria-label*="menu"]')
          
          if (width >= 1024) {
            // Desktop: navigation should be visible
            expect(desktopNav).toBeInTheDocument()
          } else {
            // Mobile: menu button should be visible
            expect(mobileMenuButton).toBeInTheDocument()
          }
          
          // Verify logo is always visible
          const logo = container.querySelector('a[aria-label*="Home"]')
          expect(logo).toBeInTheDocument()
          
          unmount()
        }
      ),
      { numRuns: 100 }
    )
  })

  test('Property 2: Hero section maintains readability across all viewport sizes', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 2560 }),
        fc.integer({ min: 600, max: 1200 }),
        (width, height) => {
          setViewportSize(width, height)
          
          const { container, unmount } = render(<Hero />)
          
          // Verify hero renders without errors
          const heroSection = container.querySelector('div')
          expect(heroSection).toBeInTheDocument()
          
          // Check for horizontal overflow
          expect(hasHorizontalOverflow(heroSection as HTMLElement)).toBe(false)
          
          // Verify heading is present
          const heading = container.querySelector('h1')
          expect(heading).toBeInTheDocument()
          
          // Verify CTA buttons are present
          const buttons = container.querySelectorAll('a[href]')
          expect(buttons.length).toBeGreaterThan(0)
          
          unmount()
        }
      ),
      { numRuns: 100 }
    )
  })

  test('Property 2: Footer remains structured across all viewport sizes', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 2560 }),
        fc.integer({ min: 600, max: 1200 }),
        (width, height) => {
          setViewportSize(width, height)
          
          const { container, unmount } = render(<Footer />)
          
          // Verify footer renders without errors
          const footer = container.querySelector('footer')
          expect(footer).toBeInTheDocument()
          
          // Check for horizontal overflow
          expect(hasHorizontalOverflow(footer as HTMLElement)).toBe(false)
          
          // Verify contact information is accessible
          const contactLinks = container.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]')
          expect(contactLinks.length).toBeGreaterThan(0)
          
          // Verify navigation links are present
          const navLinks = container.querySelectorAll('a[href^="/"]')
          expect(navLinks.length).toBeGreaterThan(0)
          
          unmount()
        }
      ),
      { numRuns: 100 }
    )
  })

  test('Property 2: ProgramsPreview adapts layout across viewport sizes', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 2560 }),
        fc.integer({ min: 600, max: 1200 }),
        (width, height) => {
          setViewportSize(width, height)
          
          const { container, unmount } = render(<ProgramsPreview />)
          
          // Verify component renders without errors - it uses Container which renders a div
          const mainDiv = container.querySelector('div')
          expect(mainDiv).toBeInTheDocument()
          
          // Check for horizontal overflow
          if (mainDiv) {
            expect(hasHorizontalOverflow(mainDiv)).toBe(false)
          }
          
          // Verify program cards are present
          const programList = container.querySelector('dl')
          expect(programList).toBeInTheDocument()
          
          unmount()
        }
      ),
      { numRuns: 100 }
    )
  })

  test('Property 2: TestimonialsPreview maintains readability on mobile devices', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 768 }), // Focus on mobile viewport sizes
        fc.integer({ min: 600, max: 1200 }),
        (width, height) => {
          setViewportSize(width, height)
          
          const { container, unmount } = render(<TestimonialsPreview />)
          
          // Verify component renders without errors - it uses Container which renders a div
          const mainDiv = container.querySelector('div')
          expect(mainDiv).toBeInTheDocument()
          
          // Check for horizontal overflow (critical for mobile)
          if (mainDiv) {
            expect(hasHorizontalOverflow(mainDiv)).toBe(false)
          }
          
          // Verify testimonial content is present
          const testimonials = container.querySelectorAll('figure')
          expect(testimonials.length).toBeGreaterThan(0)
          
          unmount()
        }
      ),
      { numRuns: 100 }
    )
  })

  test('Property 2: ContactForm remains functional across all viewport sizes', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 2560 }),
        fc.integer({ min: 600, max: 1200 }),
        (width, height) => {
          setViewportSize(width, height)
          
          const { container, unmount } = render(<ContactForm />)
          
          // Verify form renders without errors
          const form = container.querySelector('form')
          expect(form).toBeInTheDocument()
          
          // Check for horizontal overflow
          if (form) {
            expect(hasHorizontalOverflow(form)).toBe(false)
          }
          
          // Verify form inputs are accessible
          const inputs = container.querySelectorAll('input, textarea, select')
          expect(inputs.length).toBeGreaterThan(0)
          
          // Verify navigation buttons are present (Next/Previous buttons)
          const buttons = container.querySelectorAll('button')
          expect(buttons.length).toBeGreaterThan(0)
          
          unmount()
        }
      ),
      { numRuns: 100 }
    )
  })

  test('Property 2: Content remains accessible without horizontal scrolling', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 2560 }),
        fc.constantFrom(
          { component: Navbar, name: 'Navbar' },
          { component: Hero, name: 'Hero' },
          { component: Footer, name: 'Footer' },
          { component: ProgramsPreview, name: 'ProgramsPreview' },
          { component: TestimonialsPreview, name: 'TestimonialsPreview' },
          { component: ContactForm, name: 'ContactForm' }
        ),
        (width, componentInfo) => {
          setViewportSize(width, 800)
          
          const Component = componentInfo.component
          const { container, unmount } = render(<Component />)
          
          // Get the root element
          const rootElement = container.firstChild as HTMLElement
          
          // Verify no horizontal overflow at any viewport size
          if (rootElement) {
            expect(hasHorizontalOverflow(rootElement)).toBe(false)
          }
          
          // Verify component renders successfully
          expect(rootElement).toBeInTheDocument()
          
          unmount()
        }
      ),
      { numRuns: 100 }
    )
  })

  test('Property 2: Text elements maintain minimum readable font size', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 2560 }),
        fc.constantFrom(
          { component: Navbar, name: 'Navbar' },
          { component: Hero, name: 'Hero' },
          { component: Footer, name: 'Footer' }
        ),
        (width, componentInfo) => {
          setViewportSize(width, 800)
          
          const Component = componentInfo.component
          const { container, unmount } = render(<Component />)
          
          // Check all text elements for readable font size
          const textElements = container.querySelectorAll('p, span, a, button, h1, h2, h3, h4, h5, h6, label')
          
          textElements.forEach((element) => {
            const htmlElement = element as HTMLElement
            // Skip hidden elements
            if (htmlElement.offsetParent !== null) {
              expect(hasReadableText(htmlElement)).toBe(true)
            }
          })
          
          unmount()
        }
      ),
      { numRuns: 100 }
    )
  })
})
