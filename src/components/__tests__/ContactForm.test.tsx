/**
 * Unit Tests for ContactForm Component
 * Validates: Requirements 6.1, 6.2
 */

import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import ContactForm from '../ContactForm'

describe('ContactForm Component', () => {
  afterEach(() => {
    cleanup()
  })

  describe('Form Rendering', () => {
    test('renders initial step with basic information fields', () => {
      render(<ContactForm />)

      expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument()
    })

    test('renders progress indicator with all steps', () => {
      render(<ContactForm />)

      expect(screen.getByText('Basic Information')).toBeInTheDocument()
      expect(screen.getByRole('progressbar')).toBeInTheDocument()
    })

    test('renders navigation buttons', () => {
      render(<ContactForm />)

      expect(screen.getByText('Previous')).toBeInTheDocument()
      expect(screen.getByText('Next')).toBeInTheDocument()
    })

    test('previous button is disabled on first step', () => {
      render(<ContactForm />)

      const prevButton = screen.getByText('Previous')
      expect(prevButton).toBeDisabled()
    })
  })

  describe('Form Validation', () => {
    test('shows error for invalid name', async () => {
      render(<ContactForm />)

      const nameInput = screen.getByLabelText(/full name/i)
      fireEvent.change(nameInput, { target: { value: 'J' } })
      fireEvent.blur(nameInput)

      await waitFor(() => {
        expect(screen.getByText(/at least 2 characters/i)).toBeInTheDocument()
      })
    })

    test('shows error for invalid email', async () => {
      render(<ContactForm />)

      const emailInput = screen.getByLabelText(/email address/i)
      fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
      fireEvent.blur(emailInput)

      await waitFor(() => {
        expect(screen.getByText(/valid email/i)).toBeInTheDocument()
      })
    })

    test('accepts valid name input', async () => {
      render(<ContactForm />)

      const nameInput = screen.getByLabelText(/full name/i)
      fireEvent.change(nameInput, { target: { value: 'John Doe' } })

      expect(nameInput).toHaveValue('John Doe')
    })

    test('accepts valid email input', async () => {
      render(<ContactForm />)

      const emailInput = screen.getByLabelText(/email address/i)
      fireEvent.change(emailInput, { target: { value: 'john@example.com' } })

      expect(emailInput).toHaveValue('john@example.com')
    })
  })

  describe('Multi-Step Navigation', () => {
    test('advances to step 2 with valid step 1 data', async () => {
      render(<ContactForm />)

      // Fill step 1
      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john@example.com' } })

      // Click next
      const nextButton = screen.getByText('Next')
      fireEvent.click(nextButton)

      // Wait for step 2 to appear
      await waitFor(() => {
        expect(screen.getByText('Inquiry Details')).toBeInTheDocument()
      })
    })

    test('navigates back to previous step', async () => {
      render(<ContactForm />)

      // Fill step 1 and advance
      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john@example.com' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByText('Inquiry Details')).toBeInTheDocument()
      })

      // Go back
      const prevButton = screen.getByText('Previous')
      fireEvent.click(prevButton)

      await waitFor(() => {
        expect(screen.getByText('Basic Information')).toBeInTheDocument()
      })
    })
  })

  describe('Form Submission', () => {
    test('calls onSubmit with form data', async () => {
      const mockOnSubmit = jest.fn().mockResolvedValue(undefined)
      render(<ContactForm onSubmit={mockOnSubmit} />)

      // Fill all steps
      // Step 1
      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john@example.com' } })
      fireEvent.click(screen.getByText('Next'))

      // Step 2
      await waitFor(() => {
        expect(screen.getByLabelText(/type of inquiry/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/type of inquiry/i), { target: { value: 'general' } })
      fireEvent.click(screen.getByText('Next'))

      // Step 3
      await waitFor(() => {
        expect(screen.getByLabelText(/subject/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: 'Test Subject' } })
      fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'This is a test message.' } })
      fireEvent.click(screen.getByText('Next'))

      // Step 4
      await waitFor(() => {
        expect(screen.getByText('Preferences')).toBeInTheDocument()
      })
      
      const privacyCheckbox = screen.getByRole('checkbox', { name: /privacy policy/i })
      fireEvent.click(privacyCheckbox)

      // Submit
      const submitButton = screen.getByText('Send Message')
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalled()
      })
    })

    test('shows success message after submission', async () => {
      const mockOnSubmit = jest.fn().mockResolvedValue(undefined)
      render(<ContactForm onSubmit={mockOnSubmit} />)

      // Fill and submit form (abbreviated)
      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john@example.com' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/type of inquiry/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/type of inquiry/i), { target: { value: 'general' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/subject/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: 'Test Subject' } })
      fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'This is a test message.' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByText('Preferences')).toBeInTheDocument()
      })
      
      const privacyCheckbox = screen.getByRole('checkbox', { name: /privacy policy/i })
      fireEvent.click(privacyCheckbox)

      const submitButton = screen.getByText('Send Message')
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(screen.getByText(/thank you/i)).toBeInTheDocument()
      })
    })

    test('shows error message on submission failure', async () => {
      const mockOnSubmit = jest.fn().mockRejectedValue(new Error('Network error'))
      render(<ContactForm onSubmit={mockOnSubmit} />)

      // Fill and submit form (abbreviated)
      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john@example.com' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/type of inquiry/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/type of inquiry/i), { target: { value: 'general' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/subject/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: 'Test Subject' } })
      fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'This is a test message.' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByText('Preferences')).toBeInTheDocument()
      })
      
      const privacyCheckbox = screen.getByRole('checkbox', { name: /privacy policy/i })
      fireEvent.click(privacyCheckbox)

      const submitButton = screen.getByText('Send Message')
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(screen.getByText(/network error/i)).toBeInTheDocument()
      })
    })
  })

  describe('Conditional Fields', () => {
    test('shows program field when inquiry type is programs', async () => {
      render(<ContactForm />)

      // Navigate to step 2
      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john@example.com' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/type of inquiry/i)).toBeInTheDocument()
      })

      // Select programs inquiry type
      fireEvent.change(screen.getByLabelText(/type of inquiry/i), { target: { value: 'programs' } })

      // Program field should appear
      await waitFor(() => {
        expect(screen.getByLabelText(/specific program/i)).toBeInTheDocument()
      })
    })

    test('shows best time to call when phone contact selected', async () => {
      render(<ContactForm />)

      // Navigate to step 4
      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john@example.com' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/type of inquiry/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/type of inquiry/i), { target: { value: 'general' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/subject/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: 'Test Subject' } })
      fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'This is a test message.' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByText('Preferences')).toBeInTheDocument()
      })

      // Select phone as preferred contact
      const phoneRadio = screen.getByRole('radio', { name: /phone/i })
      fireEvent.click(phoneRadio)

      // Best time to call field should appear
      await waitFor(() => {
        expect(screen.getByLabelText(/best time to call/i)).toBeInTheDocument()
      })
    })
  })

  describe('Accessibility', () => {
    test('form has proper ARIA attributes', () => {
      render(<ContactForm />)

      const form = screen.getByRole('form')
      expect(form).toBeInTheDocument()

      const progressbar = screen.getByRole('progressbar')
      expect(progressbar).toHaveAttribute('aria-valuenow', '1')
      expect(progressbar).toHaveAttribute('aria-valuemin', '1')
      expect(progressbar).toHaveAttribute('aria-valuemax', '4')
    })

    test('required fields have aria-required attribute', () => {
      render(<ContactForm />)

      const nameInput = screen.getByLabelText(/full name/i)
      const emailInput = screen.getByLabelText(/email address/i)

      expect(nameInput).toHaveAttribute('aria-required', 'true')
      expect(emailInput).toHaveAttribute('aria-required', 'true')
    })

    test('error messages have proper ARIA attributes', async () => {
      render(<ContactForm />)

      const nameInput = screen.getByLabelText(/full name/i)
      fireEvent.change(nameInput, { target: { value: 'J' } })
      fireEvent.blur(nameInput)

      await waitFor(() => {
        const errorMessage = screen.getByRole('alert')
        expect(errorMessage).toBeInTheDocument()
        expect(nameInput).toHaveAttribute('aria-invalid', 'true')
        expect(nameInput).toHaveAttribute('aria-describedby', 'name-error')
      })
    })
  })

  describe('Character Counter', () => {
    test('displays character count for message field', async () => {
      render(<ContactForm />)

      // Navigate to step 3
      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john@example.com' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/type of inquiry/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/type of inquiry/i), { target: { value: 'general' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/message/i)).toBeInTheDocument()
      })

      const messageInput = screen.getByLabelText(/message/i)
      fireEvent.change(messageInput, { target: { value: 'Test message' } })

      expect(screen.getByText(/12\/2000 characters/i)).toBeInTheDocument()
    })
  })

  describe('Success State', () => {
    test('shows success message and reset button after submission', async () => {
      const mockOnSubmit = jest.fn().mockResolvedValue(undefined)
      render(<ContactForm onSubmit={mockOnSubmit} />)

      // Complete form submission (abbreviated)
      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john@example.com' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/type of inquiry/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/type of inquiry/i), { target: { value: 'general' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/subject/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: 'Test Subject' } })
      fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'This is a test message.' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByText('Preferences')).toBeInTheDocument()
      })
      
      const privacyCheckbox = screen.getByRole('checkbox', { name: /privacy policy/i })
      fireEvent.click(privacyCheckbox)

      fireEvent.click(screen.getByText('Send Message'))

      await waitFor(() => {
        expect(screen.getByText(/thank you/i)).toBeInTheDocument()
        expect(screen.getByText(/send another message/i)).toBeInTheDocument()
      })
    })

    test('resets form when clicking send another message', async () => {
      const mockOnSubmit = jest.fn().mockResolvedValue(undefined)
      render(<ContactForm onSubmit={mockOnSubmit} />)

      // Complete submission (abbreviated)
      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john@example.com' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/type of inquiry/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/type of inquiry/i), { target: { value: 'general' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByLabelText(/subject/i)).toBeInTheDocument()
      })
      fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: 'Test Subject' } })
      fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'This is a test message.' } })
      fireEvent.click(screen.getByText('Next'))

      await waitFor(() => {
        expect(screen.getByText('Preferences')).toBeInTheDocument()
      })
      
      const privacyCheckbox = screen.getByRole('checkbox', { name: /privacy policy/i })
      fireEvent.click(privacyCheckbox)

      fireEvent.click(screen.getByText('Send Message'))

      await waitFor(() => {
        expect(screen.getByText(/send another message/i)).toBeInTheDocument()
      })

      // Click reset button
      fireEvent.click(screen.getByText(/send another message/i))

      await waitFor(() => {
        expect(screen.getByText('Basic Information')).toBeInTheDocument()
      })
    })
  })
})
