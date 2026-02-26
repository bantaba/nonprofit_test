/**
 * Unit Tests for Contact Form Validation
 * Validates: Requirements 6.1, 6.2
 */

import { 
  contactFormSchema, 
  step1Schema, 
  step2Schema, 
  step3Schema, 
  step4Schema,
  type ContactFormData 
} from '../contact'

describe('Contact Form Validation', () => {
  describe('contactFormSchema - Full Form Validation', () => {
    const validFormData: ContactFormData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890',
      inquiryType: 'general',
      urgency: 'medium',
      subject: 'Test Subject',
      message: 'This is a test message with enough characters.',
      preferredContact: 'email',
      newsletter: false,
      privacyConsent: true
    }

    test('validates correct form data', () => {
      const result = contactFormSchema.safeParse(validFormData)
      expect(result.success).toBe(true)
    })

    test('rejects form without required fields', () => {
      const result = contactFormSchema.safeParse({})
      expect(result.success).toBe(false)
    })

    test('validates optional phone field', () => {
      const dataWithoutPhone = { ...validFormData, phone: undefined }
      const result = contactFormSchema.safeParse(dataWithoutPhone)
      expect(result.success).toBe(true)
    })

    test('validates optional program field', () => {
      const dataWithProgram = { ...validFormData, program: 'Education Support' }
      const result = contactFormSchema.safeParse(dataWithProgram)
      expect(result.success).toBe(true)
    })
  })

  describe('Name Validation', () => {
    test('accepts valid names', () => {
      const validNames = [
        'John Doe',
        "O'Brien",
        'Mary-Jane Smith',
        'José García'
      ]

      validNames.forEach(name => {
        const result = contactFormSchema.shape.name.safeParse(name)
        expect(result.success).toBe(true)
      })
    })

    test('rejects names that are too short', () => {
      const result = contactFormSchema.shape.name.safeParse('J')
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toContain('at least 2 characters')
      }
    })

    test('rejects names that are too long', () => {
      const longName = 'A'.repeat(101)
      const result = contactFormSchema.shape.name.safeParse(longName)
      expect(result.success).toBe(false)
    })

    test('rejects names with invalid characters', () => {
      const invalidNames = ['John123', 'John@Doe', 'John.Doe']

      invalidNames.forEach(name => {
        const result = contactFormSchema.shape.name.safeParse(name)
        expect(result.success).toBe(false)
      })
    })
  })

  describe('Email Validation', () => {
    test('accepts valid email addresses', () => {
      const validEmails = [
        'test@example.com',
        'user.name@example.co.uk',
        'user+tag@example.com'
      ]

      validEmails.forEach(email => {
        const result = contactFormSchema.shape.email.safeParse(email)
        expect(result.success).toBe(true)
      })
    })

    test('rejects invalid email addresses', () => {
      const invalidEmails = [
        'notanemail',
        '@example.com',
        'user@',
        'user @example.com'
      ]

      invalidEmails.forEach(email => {
        const result = contactFormSchema.shape.email.safeParse(email)
        expect(result.success).toBe(false)
      })
    })

    test('rejects emails that are too long', () => {
      const longEmail = 'a'.repeat(250) + '@example.com'
      const result = contactFormSchema.shape.email.safeParse(longEmail)
      expect(result.success).toBe(false)
    })
  })

  describe('Phone Validation', () => {
    test('accepts valid phone formats', () => {
      const validPhones = [
        '1234567890',
        '(123) 456-7890',
        '123-456-7890',
        '+11234567890'
      ]

      validPhones.forEach(phone => {
        const result = contactFormSchema.shape.phone.safeParse(phone)
        expect(result.success).toBe(true)
      })
    })

    test('accepts undefined phone (optional field)', () => {
      const result = contactFormSchema.shape.phone.safeParse(undefined)
      expect(result.success).toBe(true)
    })

    test('rejects invalid phone formats', () => {
      const invalidPhones = [
        '123',
        'abcdefghij',
        '123-45'
      ]

      invalidPhones.forEach(phone => {
        const result = contactFormSchema.shape.phone.safeParse(phone)
        expect(result.success).toBe(false)
      })
    })
  })

  describe('Inquiry Type Validation', () => {
    test('accepts valid inquiry types', () => {
      const validTypes = ['general', 'programs', 'volunteer', 'donation', 'partnership', 'media']

      validTypes.forEach(type => {
        const result = contactFormSchema.shape.inquiryType.safeParse(type)
        expect(result.success).toBe(true)
      })
    })

    test('rejects invalid inquiry types', () => {
      const result = contactFormSchema.shape.inquiryType.safeParse('invalid')
      expect(result.success).toBe(false)
    })
  })

  describe('Urgency Validation', () => {
    test('accepts valid urgency levels', () => {
      const validLevels = ['low', 'medium', 'high']

      validLevels.forEach(level => {
        const result = contactFormSchema.shape.urgency.safeParse(level)
        expect(result.success).toBe(true)
      })
    })

    test('rejects invalid urgency levels', () => {
      const result = contactFormSchema.shape.urgency.safeParse('critical')
      expect(result.success).toBe(false)
    })
  })

  describe('Subject Validation', () => {
    test('accepts valid subjects', () => {
      const result = contactFormSchema.shape.subject.safeParse('Valid Subject')
      expect(result.success).toBe(true)
    })

    test('rejects subjects that are too short', () => {
      const result = contactFormSchema.shape.subject.safeParse('Hi')
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toContain('at least 5 characters')
      }
    })

    test('rejects subjects that are too long', () => {
      const longSubject = 'A'.repeat(201)
      const result = contactFormSchema.shape.subject.safeParse(longSubject)
      expect(result.success).toBe(false)
    })
  })

  describe('Message Validation', () => {
    test('accepts valid messages', () => {
      const result = contactFormSchema.shape.message.safeParse('This is a valid message with enough content.')
      expect(result.success).toBe(true)
    })

    test('rejects messages that are too short', () => {
      const result = contactFormSchema.shape.message.safeParse('Short')
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toContain('at least 10 characters')
      }
    })

    test('rejects messages that are too long', () => {
      const longMessage = 'A'.repeat(2001)
      const result = contactFormSchema.shape.message.safeParse(longMessage)
      expect(result.success).toBe(false)
    })
  })

  describe('Preferred Contact Validation', () => {
    test('accepts valid contact methods', () => {
      const validMethods = ['email', 'phone', 'either']

      validMethods.forEach(method => {
        const result = contactFormSchema.shape.preferredContact.safeParse(method)
        expect(result.success).toBe(true)
      })
    })

    test('rejects invalid contact methods', () => {
      const result = contactFormSchema.shape.preferredContact.safeParse('mail')
      expect(result.success).toBe(false)
    })
  })

  describe('Privacy Consent Validation', () => {
    test('accepts true consent', () => {
      const result = contactFormSchema.shape.privacyConsent.safeParse(true)
      expect(result.success).toBe(true)
    })

    test('rejects false consent', () => {
      const result = contactFormSchema.shape.privacyConsent.safeParse(false)
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toContain('privacy policy')
      }
    })
  })

  describe('Step Schemas', () => {
    test('step1Schema validates basic information', () => {
      const validStep1 = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890'
      }

      const result = step1Schema.safeParse(validStep1)
      expect(result.success).toBe(true)
    })

    test('step2Schema validates inquiry details', () => {
      const validStep2 = {
        inquiryType: 'programs',
        program: 'Education Support',
        urgency: 'medium'
      }

      const result = step2Schema.safeParse(validStep2)
      expect(result.success).toBe(true)
    })

    test('step3Schema validates message content', () => {
      const validStep3 = {
        subject: 'Test Subject',
        message: 'This is a test message with enough content.'
      }

      const result = step3Schema.safeParse(validStep3)
      expect(result.success).toBe(true)
    })

    test('step4Schema validates preferences', () => {
      const validStep4 = {
        preferredContact: 'email',
        bestTimeToCall: 'Weekdays 9-5',
        newsletter: true,
        privacyConsent: true
      }

      const result = step4Schema.safeParse(validStep4)
      expect(result.success).toBe(true)
    })
  })

  describe('Edge Cases', () => {
    test('handles name with multiple spaces', () => {
      const result = contactFormSchema.shape.name.safeParse('John  Doe')
      expect(result.success).toBe(true)
    })

    test('handles email with plus addressing', () => {
      const result = contactFormSchema.shape.email.safeParse('user+tag@example.com')
      expect(result.success).toBe(true)
    })

    test('handles international phone format', () => {
      const result = contactFormSchema.shape.phone.safeParse('+33123456789')
      expect(result.success).toBe(true)
    })

    test('handles message with newlines', () => {
      const message = 'Line 1\nLine 2\nLine 3'
      const result = contactFormSchema.shape.message.safeParse(message)
      expect(result.success).toBe(true)
    })
  })
})
