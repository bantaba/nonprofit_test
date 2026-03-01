/**
 * Property-Based Tests for Contact Form Validation
 * Feature: modern-react-rebuild, Property 4: Form validation and submission
 * **Validates: Requirements 3.2, 6.2**
 * 
 * Property 4: For any form input, the system should validate data according to 
 * defined rules and provide appropriate feedback for both valid and invalid submissions
 */

import * as fc from 'fast-check'
import { 
  contactFormSchema, 
  step1Schema, 
  step2Schema, 
  step3Schema, 
  step4Schema,
  type ContactFormData 
} from '../contact'

describe('Property-Based Tests: Contact Form Validation', () => {
  // Generators for valid form data
  const validNameArb = fc.string({ minLength: 2, maxLength: 100 })
    .filter(s => /^[a-zA-Z\s'-]+$/.test(s))

  const validEmailArb = fc.emailAddress()
    .filter(email => email.length <= 255)

  const validPhoneArb = fc.oneof(
    fc.constant(undefined),
    fc.stringMatching(/^[0-9]{10}$/),
    fc.stringMatching(/^\([0-9]{3}\) [0-9]{3}-[0-9]{4}$/),
    fc.stringMatching(/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/),
    fc.stringMatching(/^\+1[0-9]{10}$/)
  )

  const inquiryTypeArb = fc.constantFrom(
    'general', 'programs', 'volunteer', 'donation', 'partnership', 'media'
  )

  const urgencyArb = fc.constantFrom('low', 'medium', 'high')

  const validSubjectArb = fc.string({ minLength: 5, maxLength: 200 })

  const validMessageArb = fc.string({ minLength: 10, maxLength: 2000 })

  const preferredContactArb = fc.constantFrom('email', 'phone', 'either')

  const validFormDataArb: fc.Arbitrary<ContactFormData> = fc.record({
    name: validNameArb,
    email: validEmailArb,
    phone: validPhoneArb,
    inquiryType: inquiryTypeArb,
    program: fc.option(fc.string({ maxLength: 100 }), { nil: undefined }),
    urgency: urgencyArb,
    subject: validSubjectArb,
    message: validMessageArb,
    preferredContact: preferredContactArb,
    bestTimeToCall: fc.option(fc.string({ maxLength: 100 }), { nil: undefined }),
    newsletter: fc.boolean(),
    privacyConsent: fc.constant(true)
  })

  /**
   * Property 4.1: Valid form data should always pass validation
   * Tests that properly formatted data is accepted by the validation schema
   */
  test('Property 4.1: All valid form data should pass validation', () => {
    fc.assert(
      fc.property(validFormDataArb, (formData) => {
        const result = contactFormSchema.safeParse(formData)
        return result.success === true
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.2: Name validation should reject invalid characters
   * Tests that names with numbers or special characters are rejected
   */
  test('Property 4.2: Names with invalid characters should be rejected', () => {
    const invalidNameArb = fc.string({ minLength: 2, maxLength: 100 })
      .filter(s => /[0-9@#$%^&*()+=\[\]{}|\\;:,.<>?/]/.test(s))

    fc.assert(
      fc.property(invalidNameArb, (name) => {
        const result = contactFormSchema.shape.name.safeParse(name)
        return result.success === false
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.3: Name length constraints should be enforced
   * Tests that names outside the valid length range are rejected
   */
  test('Property 4.3: Names outside length constraints should be rejected', () => {
    const invalidLengthNameArb = fc.oneof(
      fc.string({ maxLength: 1 }).filter(s => /^[a-zA-Z\s'-]+$/.test(s) && s.length < 2),
      fc.string({ minLength: 101, maxLength: 200 }).filter(s => /^[a-zA-Z\s'-]+$/.test(s))
    )

    fc.assert(
      fc.property(invalidLengthNameArb, (name) => {
        const result = contactFormSchema.shape.name.safeParse(name)
        return result.success === false
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.4: Email validation should reject malformed emails
   * Tests that invalid email formats are rejected
   */
  test('Property 4.4: Malformed emails should be rejected', () => {
    const invalidEmailArb = fc.oneof(
      fc.string().filter(s => !s.includes('@')),
      fc.string().filter(s => s.includes('@') && !s.includes('.')),
      fc.string({ minLength: 256, maxLength: 300 })
    )

    fc.assert(
      fc.property(invalidEmailArb, (email) => {
        const result = contactFormSchema.shape.email.safeParse(email)
        return result.success === false
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.5: Subject length constraints should be enforced
   * Tests that subjects outside valid length range are rejected
   */
  test('Property 4.5: Subjects outside length constraints should be rejected', () => {
    const invalidSubjectArb = fc.oneof(
      fc.string({ maxLength: 4 }),
      fc.string({ minLength: 201, maxLength: 300 })
    )

    fc.assert(
      fc.property(invalidSubjectArb, (subject) => {
        const result = contactFormSchema.shape.subject.safeParse(subject)
        return result.success === false
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.6: Message length constraints should be enforced
   * Tests that messages outside valid length range are rejected
   */
  test('Property 4.6: Messages outside length constraints should be rejected', () => {
    const invalidMessageArb = fc.oneof(
      fc.string({ maxLength: 9 }),
      fc.string({ minLength: 2001, maxLength: 3000 })
    )

    fc.assert(
      fc.property(invalidMessageArb, (message) => {
        const result = contactFormSchema.shape.message.safeParse(message)
        return result.success === false
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.7: Privacy consent must be true
   * Tests that form submission requires explicit privacy consent
   */
  test('Property 4.7: Privacy consent must be explicitly true', () => {
    fc.assert(
      fc.property(validFormDataArb, (formData) => {
        const dataWithoutConsent = { ...formData, privacyConsent: false }
        const result = contactFormSchema.safeParse(dataWithoutConsent)
        return result.success === false
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.8: Invalid inquiry types should be rejected
   * Tests that only predefined inquiry types are accepted
   */
  test('Property 4.8: Invalid inquiry types should be rejected', () => {
    const invalidInquiryTypeArb = fc.string()
      .filter(s => !['general', 'programs', 'volunteer', 'donation', 'partnership', 'media'].includes(s))

    fc.assert(
      fc.property(invalidInquiryTypeArb, (inquiryType) => {
        const result = contactFormSchema.shape.inquiryType.safeParse(inquiryType)
        return result.success === false
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.9: Invalid urgency levels should be rejected
   * Tests that only predefined urgency levels are accepted
   */
  test('Property 4.9: Invalid urgency levels should be rejected', () => {
    const invalidUrgencyArb = fc.string()
      .filter(s => !['low', 'medium', 'high'].includes(s))

    fc.assert(
      fc.property(invalidUrgencyArb, (urgency) => {
        const result = contactFormSchema.shape.urgency.safeParse(urgency)
        return result.success === false
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.10: Invalid preferred contact methods should be rejected
   * Tests that only predefined contact methods are accepted
   */
  test('Property 4.10: Invalid preferred contact methods should be rejected', () => {
    const invalidContactMethodArb = fc.string()
      .filter(s => !['email', 'phone', 'either'].includes(s))

    fc.assert(
      fc.property(invalidContactMethodArb, (method) => {
        const result = contactFormSchema.shape.preferredContact.safeParse(method)
        return result.success === false
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.11: Step-wise validation should match full schema validation
   * Tests that validating each step individually is consistent with full form validation
   */
  test('Property 4.11: Step-wise validation should be consistent with full validation', () => {
    fc.assert(
      fc.property(validFormDataArb, (formData) => {
        const step1Data = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone
        }
        const step2Data = {
          inquiryType: formData.inquiryType,
          program: formData.program,
          urgency: formData.urgency
        }
        const step3Data = {
          subject: formData.subject,
          message: formData.message
        }
        const step4Data = {
          preferredContact: formData.preferredContact,
          bestTimeToCall: formData.bestTimeToCall,
          newsletter: formData.newsletter,
          privacyConsent: formData.privacyConsent
        }

        const step1Valid = step1Schema.safeParse(step1Data).success
        const step2Valid = step2Schema.safeParse(step2Data).success
        const step3Valid = step3Schema.safeParse(step3Data).success
        const step4Valid = step4Schema.safeParse(step4Data).success
        const fullValid = contactFormSchema.safeParse(formData).success

        // If all steps are valid, the full form should be valid
        return (step1Valid && step2Valid && step3Valid && step4Valid) === fullValid
      }),
      { numRuns: 20 }
    )
  })

  /**
   * Property 4.12: Validation errors should provide meaningful feedback
   * Tests that validation failures include error messages
   */
  test('Property 4.12: Validation failures should provide error messages', () => {
    const invalidFormDataArb = fc.record({
      name: fc.string({ maxLength: 1 }), // Too short
      email: fc.string().filter(s => !s.includes('@')), // Invalid email
      inquiryType: fc.constant('general'),
      urgency: fc.constant('medium'),
      subject: fc.string({ maxLength: 4 }), // Too short
      message: fc.string({ maxLength: 9 }), // Too short
      preferredContact: fc.constant('email'),
      privacyConsent: fc.constant(false) // Must be true
    })

    fc.assert(
      fc.property(invalidFormDataArb, (formData) => {
        const result = contactFormSchema.safeParse(formData)
        if (result.success) return false
        
        // Should have error messages for invalid fields
        return result.error.issues.length > 0 && 
               result.error.issues.every(issue => issue.message.length > 0)
      }),
      { numRuns: 20 }
    )
  })
})

