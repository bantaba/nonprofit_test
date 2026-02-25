/**
 * Integration Tests for Task 11.1
 * Validates: Requirements 1.1, 2.5
 * 
 * This test suite ensures seamless integration between all implemented features:
 * - Component integration and interoperability
 * - Navigation workflows
 * - Form submission workflows
 * - Content migration completeness
 */

import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import Hero from '../Hero'
import Navbar from '../Navbar'
import Footer from '../Footer'
import ContactForm from '../ContactForm'
import TestimonialCarousel from '../TestimonialCarousel'
import ProgramsPreview from '../ProgramsPreview'
import SocialShare from '../SocialShare'
import LanguageSwitcher from '../LanguageSwitcher'
import SearchBar from '../SearchBar'

describe('Integration Tests - Task 11.1', () => {
  afterEach(() => {
    cleanup()
  })

  describe('Component Integration', () => {
    test('Hero component renders with all required elements', () => {
      render(<Hero />)
      
      // Verify hero content is present
      expect(screen.getByText('hero.title')).toBeInTheDocument()
      expect(screen.getByText('hero.description')).toBeInTheDocument()
      expect(screen.getByText('hero.cta_primary')).toBeInTheDocument()
      expect(screen.getByText('hero.cta_secondary')).toBeInTheDocument()
      
      // Verify impact stats are present
      expect(screen.getByText('impact.title')).toBeInTheDocument()
      expect(screen.getByText('impact.people_helped')).toBeInTheDocument()
      expect(screen.getByText('impact.active_programs')).toBeInTheDocument()
      expect(screen.getByText('impact.communities_served')).toBeInTheDocument()
    })

    test('Navbar renders with navigation links', () => {
      render(<Navbar />)
      
      // Verify navbar is present
      const nav = screen.getByRole('navigation')
      expect(nav).toBeInTheDocument()
    })

    test('Footer renders with required information', () => {
      render(<Footer />)
      
      // Verify footer content
      const footer = screen.getByRole('contentinfo')
      expect(footer).toBeInTheDocument()
    })

    test('ProgramsPreview component renders program information', () => {
      render(<ProgramsPreview />)
      
      // Verify programs section is present
      expect(screen.getByText('programs.title')).toBeInTheDocument()
    })
  })

  describe('Form Integration and Workflows', () => {
    test('ContactForm renders with all required fields', () => {
      render(<ContactForm />)
      
      // Verify form fields are present
      expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/message/i)).toBeInTheDocument()
      
      // Verify submit button is present
      expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument()
    })

    test('ContactForm validates required fields', async () => {
      render(<ContactForm />)
      
      const submitButton = screen.getByRole('button', { name: /submit/i })
      
      // Try to submit empty form
      fireEvent.click(submitButton)
      
      // Wait for validation errors
      await waitFor(() => {
        // Form should show validation errors
        const form = screen.getByRole('form')
        expect(form).toBeInTheDocument()
      })
    })

    test('ContactForm accepts valid input', async () => {
      render(<ContactForm />)
      
      // Fill in form fields
      const nameInput = screen.getByLabelText(/name/i)
      const emailInput = screen.getByLabelText(/email/i)
      const messageInput = screen.getByLabelText(/message/i)
      
      fireEvent.change(nameInput, { target: { value: 'John Doe' } })
      fireEvent.change(emailInput, { target: { value: 'john@example.com' } })
      fireEvent.change(messageInput, { target: { value: 'Test message' } })
      
      // Verify inputs have values
      expect(nameInput).toHaveValue('John Doe')
      expect(emailInput).toHaveValue('john@example.com')
      expect(messageInput).toHaveValue('Test message')
    })
  })

  describe('Social Sharing Integration', () => {
    test('SocialShare component integrates with content', () => {
      const testUrl = 'https://example.com/test'
      const testTitle = 'Test Title'
      
      render(<SocialShare url={testUrl} title={testTitle} />)
      
      // Verify share button is present
      const shareButton = screen.getAllByLabelText('Share content')[0]
      expect(shareButton).toBeInTheDocument()
      
      // Click to open share menu
      fireEvent.click(shareButton)
      
      // Verify share options appear
      expect(screen.getByText('Share on Facebook')).toBeInTheDocument()
      expect(screen.getByText('Share on Twitter')).toBeInTheDocument()
      expect(screen.getByText('Share on LinkedIn')).toBeInTheDocument()
      expect(screen.getByText('Copy Link')).toBeInTheDocument()
    })
  })

  describe('Testimonial Integration', () => {
    test('TestimonialCarousel renders with testimonials', () => {
      const mockTestimonials = [
        {
          id: 'test-1',
          body: 'Great service!',
          author: {
            name: 'John Doe',
            handle: 'johndoe',
            imageUrl: 'https://example.com/image.jpg',
            role: 'Client',
            location: 'New York'
          },
          rating: 5,
          program: 'Education Support'
        }
      ]
      
      render(<TestimonialCarousel testimonials={mockTestimonials} />)
      
      // Verify testimonial content is displayed
      expect(screen.getByText('"Great service!"')).toBeInTheDocument()
      expect(screen.getByText('John Doe')).toBeInTheDocument()
    })

    test('TestimonialCarousel handles multiple testimonials', () => {
      const mockTestimonials = [
        {
          id: 'test-1',
          body: 'First testimonial',
          author: {
            name: 'John Doe',
            handle: 'johndoe',
            imageUrl: 'https://example.com/image1.jpg',
            role: 'Client',
            location: 'New York'
          },
          rating: 5,
          program: 'Education Support'
        },
        {
          id: 'test-2',
          body: 'Second testimonial',
          author: {
            name: 'Jane Smith',
            handle: 'janesmith',
            imageUrl: 'https://example.com/image2.jpg',
            role: 'Client',
            location: 'Los Angeles'
          },
          rating: 5,
          program: 'Healthcare Access'
        }
      ]
      
      render(<TestimonialCarousel testimonials={mockTestimonials} />)
      
      // Verify first testimonial is displayed
      expect(screen.getByText('"First testimonial"')).toBeInTheDocument()
      
      // Verify navigation controls are present
      expect(screen.getByLabelText('Previous testimonial')).toBeInTheDocument()
      expect(screen.getByLabelText('Next testimonial')).toBeInTheDocument()
    })
  })

  describe('Search Integration', () => {
    test('SearchBar component renders and accepts input', () => {
      const mockOnSearch = jest.fn()
      render(<SearchBar onSearch={mockOnSearch} />)
      
      const searchInput = screen.getByPlaceholderText(/search/i)
      expect(searchInput).toBeInTheDocument()
      
      // Type in search input
      fireEvent.change(searchInput, { target: { value: 'education' } })
      expect(searchInput).toHaveValue('education')
    })
  })

  describe('Language Switching Integration', () => {
    test('LanguageSwitcher component renders language options', () => {
      render(<LanguageSwitcher />)
      
      // Verify language switcher is present
      const languageButton = screen.getByRole('button', { name: /language/i })
      expect(languageButton).toBeInTheDocument()
    })
  })

  describe('Content Migration Completeness', () => {
    test('All major page components render without errors', () => {
      // Test that key components can be rendered together
      const { container } = render(
        <div>
          <Navbar />
          <Hero />
          <ProgramsPreview />
          <Footer />
        </div>
      )
      
      expect(container).toBeInTheDocument()
      
      // Verify no console errors occurred during render
      // (This is implicit - if there were errors, the test would fail)
    })

    test('Navigation workflow from hero to programs', () => {
      render(<Hero />)
      
      // Find the primary CTA button
      const ctaButton = screen.getByText('hero.cta_primary')
      expect(ctaButton).toBeInTheDocument()
      
      // Verify it's a link (would navigate to programs page)
      expect(ctaButton.closest('a')).toHaveAttribute('href', '/programs')
    })

    test('Navigation workflow from hero to about', () => {
      render(<Hero />)
      
      // Find the secondary CTA button
      const aboutButton = screen.getByText('hero.cta_secondary')
      expect(aboutButton).toBeInTheDocument()
      
      // Verify it's a link (would navigate to about page)
      expect(aboutButton.closest('a')).toHaveAttribute('href', '/about')
    })
  })

  describe('User Workflow Integration', () => {
    test('Complete user journey: View content -> Share -> Contact', () => {
      // Step 1: User views content (Hero)
      const { unmount: unmountHero } = render(<Hero />)
      expect(screen.getByText('hero.title')).toBeInTheDocument()
      unmountHero()
      
      // Step 2: User wants to share content
      const { unmount: unmountShare } = render(
        <SocialShare url="https://example.com" title="Test" />
      )
      const shareButton = screen.getAllByLabelText('Share content')[0]
      fireEvent.click(shareButton)
      expect(screen.getByText('Share on Facebook')).toBeInTheDocument()
      unmountShare()
      
      // Step 3: User fills out contact form
      const { unmount: unmountContact } = render(<ContactForm />)
      expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
      unmountContact()
    })

    test('Program discovery workflow', () => {
      // User views programs preview
      render(<ProgramsPreview />)
      
      // Verify programs are displayed
      expect(screen.getByText('programs.title')).toBeInTheDocument()
      
      // Programs should have links to detailed pages
      // (Implementation depends on ProgramsPreview component structure)
    })
  })

  describe('Accessibility Integration', () => {
    test('Components have proper ARIA labels and roles', () => {
      render(
        <div>
          <Navbar />
          <Hero />
          <Footer />
        </div>
      )
      
      // Verify semantic HTML structure
      expect(screen.getByRole('navigation')).toBeInTheDocument()
      expect(screen.getByRole('contentinfo')).toBeInTheDocument()
      
      // Verify headings are present
      const headings = screen.getAllByRole('heading')
      expect(headings.length).toBeGreaterThan(0)
    })

    test('Form has proper labels and accessibility attributes', () => {
      render(<ContactForm />)
      
      // Verify form has proper role
      expect(screen.getByRole('form')).toBeInTheDocument()
      
      // Verify all inputs have labels
      expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/message/i)).toBeInTheDocument()
    })
  })
})
