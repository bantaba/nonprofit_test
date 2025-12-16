import { z } from 'zod'

// Contact form validation schema
export const contactFormSchema = z.object({
  // Step 1: Basic Information
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes'),
  
  email: z.string()
    .email('Please enter a valid email address')
    .max(255, 'Email must be less than 255 characters'),
  
  phone: z.string()
    .optional()
    .refine((val) => {
      if (!val) return true
      // Allow various phone number formats
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$|^[\(]?[\d]{3}[\)]?[\s\-]?[\d]{3}[\s\-]?[\d]{4}$/
      return phoneRegex.test(val.replace(/[\s\-\(\)]/g, ''))
    }, 'Please enter a valid phone number'),

  // Step 2: Inquiry Details
  inquiryType: z.enum([
    'general',
    'programs',
    'volunteer',
    'donation',
    'partnership',
    'media'
  ], {
    required_error: 'Please select an inquiry type'
  }),

  program: z.string().optional(),
  
  urgency: z.enum(['low', 'medium', 'high'], {
    required_error: 'Please select urgency level'
  }),

  // Step 3: Message
  subject: z.string()
    .min(5, 'Subject must be at least 5 characters')
    .max(200, 'Subject must be less than 200 characters'),
  
  message: z.string()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message must be less than 2000 characters'),

  // Step 4: Preferences
  preferredContact: z.enum(['email', 'phone', 'either'], {
    required_error: 'Please select preferred contact method'
  }),
  
  bestTimeToCall: z.string().optional(),
  
  newsletter: z.boolean().default(false),
  
  // Privacy and consent
  privacyConsent: z.boolean()
    .refine(val => val === true, 'You must agree to the privacy policy')
})

export type ContactFormData = z.infer<typeof contactFormSchema>

// Step-specific schemas for multi-step validation
export const step1Schema = contactFormSchema.pick({
  name: true,
  email: true,
  phone: true
})

export const step2Schema = contactFormSchema.pick({
  inquiryType: true,
  program: true,
  urgency: true
})

export const step3Schema = contactFormSchema.pick({
  subject: true,
  message: true
})

export const step4Schema = contactFormSchema.pick({
  preferredContact: true,
  bestTimeToCall: true,
  newsletter: true,
  privacyConsent: true
})

export type Step1Data = z.infer<typeof step1Schema>
export type Step2Data = z.infer<typeof step2Schema>
export type Step3Data = z.infer<typeof step3Schema>
export type Step4Data = z.infer<typeof step4Schema>