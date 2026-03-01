/**
 * Property-Based Tests for Form Validation
 * Feature: modern-react-rebuild, Property 4: Form validation and submission
 * Validates: Requirements 3.2, 6.2
 */

import { render, screen, cleanup } from '@testing-library/react'
import * as fc from 'fast-check'
import ContactForm from '../ContactForm'
import { contactFormSchema } from '@/lib/validations/contact'

// Mock next-intl
jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => 'en',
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

describe('Form Validation Property-Based Tests', () => {
  afterEach(() => {
    cleanup()
  })

  /**
   * Arbitrary generators for form data
   */
  
  // Valid name generator: 2-100 chars, letters, spaces, hyphens, apostrophes
  const validNameArb = fc.stringMatching(/^[a-zA-Z][a-zA-Z\s'-]{1,99}$/)
    .filter(s => s.length >= 2 && s.length <= 100)

  // Invalid name generator: violates name rules
  const invalidNameArb = fc.oneof(
    fc.constant(''), // empty
    fc.constant('a'), // too short
    fc.string({ minLength: 101, maxLength: 150 }), // too long
    fc.stringMatching(/^[0-9!@#$%^&*()]+$/), // invalid characters
  )

  // Valid email generator - use simple, reliable patterns
  const validEmailArb = fc.tuple(
    fc.stringMatching(/^[a-z]{3,10}$/), // simple local part
    fc.stringMatching(/^[a-z]{3,10}$/), // simple domain
    fc.constantFrom('com', 'org', 'net', 'edu') // TLD
  ).map(([local, domain, tld]) => `${local}@${domain}.${tld}`)

  // Invalid email generator
  const invalidEmailArb = fc.oneof(
    fc.constant('notanemail'),
    fc.constant('missing@domain'),
    fc.constant('@nodomain.com'),
    fc.constant('no-at-sign.com'),
    fc.string({ minLength: 256, maxLength: 300 }).map(s => s + '@example.com'), // too long
  )

  // Valid phone generator (optional field)
  const validPhoneArb = fc.oneof(
    fc.constant(undefined), // optional
    fc.constant(''),
    fc.stringMatching(/^\d{10}$/), // 10 digits
    fc.stringMatching(/^\(\d{3}\) \d{3}-\d{4}$/), // formatted
    fc.stringMatching(/^\+1\d{10}$/), // with country code
  )

  // Valid inquiry type generator
  const validInquiryTypeArb = fc.constantFrom(
    'general',
    'programs',
    'volunteer',
    'donation',
    'partnership',
    'media'
  )

  // Valid urgency generator
  const validUrgencyArb = fc.constantFrom('low', 'medium', 'high')

  // Valid subject generator: 5-200 chars (alphanumeric focused)
  const validSubjectArb = fc.stringMatching(/^[a-zA-Z0-9][a-zA-Z0-9\s.,!?-]{4,199}$/)
    .filter(s => s.trim().length >= 5)

  // Invalid subject generator
  const invalidSubjectArb = fc.oneof(
    fc.constant(''), // empty
    fc.string({ minLength: 1, maxLength: 4 }), // too short
    fc.string({ minLength: 201, maxLength: 250 }), // too long
  )

  // Valid message generator: 10-2000 chars (alphanumeric focused)
  const validMessageArb = fc.stringMatching(/^[a-zA-Z0-9][a-zA-Z0-9\s.,!?-]{9,1999}$/)
    .filter(s => s.trim().length >= 10)

  // Invalid message generator
  const invalidMessageArb = fc.oneof(
    fc.constant(''), // empty
    fc.string({ minLength: 1, maxLength: 9 }), // too short
    fc.string({ minLength: 2001, maxLength: 2500 }), // too long
  )

  // Valid preferred contact generator
  const validPreferredContactArb = fc.constantFrom('email', 'phone', 'either')

  // Complete valid form data generator
  const validFormDataArb = fc.record({
    name: validNameArb,
    email: validEmailArb,
    phone: validPhoneArb,
    inquiryType: validInquiryTypeArb,
    program: fc.option(fc.constantFrom(
      'Housing Assistance',
      'Food Security',
      'Job Training',
      'Educational Support',
      'Healthcare Navigation',
      'Financial Literacy',
      'Other'
    ), { nil: undefined }),
    urgency: validUrgencyArb,
    subject: validSubjectArb,
    message: validMessageArb,
    preferredContact: validPreferredContactArb,
    bestTimeToCall: fc.option(fc.string({ minLength: 5, maxLength: 50 }), { nil: undefined }),
    newsletter: fc.boolean(),
    privacyConsent: fc.constant(true), // Must be true for valid submission
  })

  /**
   * Property 4: Form validation and submission
   * **Validates: Requirements 3.2, 6.2**
   * 
   * For any form input, the system should validate data according to defined rules 
   * and provide appropriate feedback for both valid and invalid submissions
   */

  test('Property 4.1: Valid form data passes Zod schema validation', () => {
    fc.assert(
      fc.property(validFormDataArb, (formData) => {
        // Test that valid data passes the schema validation
        const result = contactFormSchema.safeParse(formData)
        expect(result.success).toBe(true)
      }),
      { numRuns: 100 }
    )
  })

  test('Property 4.2: Invalid name fails Zod schema validation', () => {
    fc.assert(
      fc.property(invalidNameArb, validEmailArb, validInquiryTypeArb, validUrgencyArb, validSubjectArb, validMessageArb, validPreferredContactArb, 
        (invalidName, email, inquiryType, urgency, subject, message, preferredContact) => {
        const formData = {
          name: invalidName,
          email,
          inquiryType,
          urgency,
          subject,
          message,
          preferredContact,
          newsletter: false,
          privacyConsent: true
        }
        
        const result = contactFormSchema.safeParse(formData)
        expect(result.success).toBe(false)
        if (!result.success) {
          // Verify that the error is related to the name field
          const nameErrors = result.error.errors.filter(e => e.path.includes('name'))
          expect(nameErrors.length).toBeGreaterThan(0)
        }
      }),
      { numRuns: 100 }
    )
  })

  test('Property 4.3: Invalid email fails Zod schema validation', () => {
    fc.assert(
      fc.property(validNameArb, invalidEmailArb, validInquiryTypeArb, validUrgencyArb, validSubjectArb, validMessageArb, validPreferredContactArb,
        (name, invalidEmail, inquiryType, urgency, subject, message, preferredContact) => {
        const formData = {
          name,
          email: invalidEmail,
          inquiryType,
          urgency,
          subject,
          message,
          preferredContact,
          newsletter: false,
          privacyConsent: true
        }
        
        const result = contactFormSchema.safeParse(formData)
        expect(result.success).toBe(false)
        if (!result.success) {
          // Verify that the error is related to the email field
          const emailErrors = result.error.errors.filter(e => e.path.includes('email'))
          expect(emailErrors.length).toBeGreaterThan(0)
        }
      }),
      { numRuns: 100 }
    )
  })

  test('Property 4.4: Invalid subject fails Zod schema validation', () => {
    fc.assert(
      fc.property(validNameArb, validEmailArb, validInquiryTypeArb, validUrgencyArb, invalidSubjectArb, validMessageArb, validPreferredContactArb,
        (name, email, inquiryType, urgency, invalidSubject, message, preferredContact) => {
        const formData = {
          name,
          email,
          inquiryType,
          urgency,
          subject: invalidSubject,
          message,
          preferredContact,
          newsletter: false,
          privacyConsent: true
        }
        
        const result = contactFormSchema.safeParse(formData)
        expect(result.success).toBe(false)
        if (!result.success) {
          // Verify that the error is related to the subject field
          const subjectErrors = result.error.errors.filter(e => e.path.includes('subject'))
          expect(subjectErrors.length).toBeGreaterThan(0)
        }
      }),
      { numRuns: 100 }
    )
  })

  test('Property 4.5: Invalid message fails Zod schema validation', () => {
    fc.assert(
      fc.property(validNameArb, validEmailArb, validInquiryTypeArb, validUrgencyArb, validSubjectArb, invalidMessageArb, validPreferredContactArb,
        (name, email, inquiryType, urgency, subject, invalidMessage, preferredContact) => {
        const formData = {
          name,
          email,
          inquiryType,
          urgency,
          subject,
          message: invalidMessage,
          preferredContact,
          newsletter: false,
          privacyConsent: true
        }
        
        const result = contactFormSchema.safeParse(formData)
        expect(result.success).toBe(false)
        if (!result.success) {
          // Verify that the error is related to the message field
          const messageErrors = result.error.errors.filter(e => e.path.includes('message'))
          expect(messageErrors.length).toBeGreaterThan(0)
        }
      }),
      { numRuns: 100 }
    )
  })

  test('Property 4.6: Missing privacy consent fails validation', () => {
    fc.assert(
      fc.property(validNameArb, validEmailArb, validInquiryTypeArb, validUrgencyArb, validSubjectArb, validMessageArb, validPreferredContactArb,
        (name, email, inquiryType, urgency, subject, message, preferredContact) => {
        const formData = {
          name,
          email,
          inquiryType,
          urgency,
          subject,
          message,
          preferredContact,
          newsletter: false,
          privacyConsent: false // Invalid: must be true
        }
        
        const result = contactFormSchema.safeParse(formData)
        expect(result.success).toBe(false)
        if (!result.success) {
          // Verify that the error is related to privacy consent
          const consentErrors = result.error.errors.filter(e => e.path.includes('privacyConsent'))
          expect(consentErrors.length).toBeGreaterThan(0)
        }
      }),
      { numRuns: 100 }
    )
  })

  test('Property 4.7: Form renders with all required validation fields', () => {
    // Single UI test to verify form structure supports validation
    const { unmount } = render(<ContactForm />)
    
    try {
      // Verify all required fields are present for validation
      expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
      expect(screen.getByText('Next')).toBeInTheDocument()
    } finally {
      unmount()
    }
  })
})
