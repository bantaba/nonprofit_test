/**
 * Unit Tests for Contact API Route
 * Validates: Requirements 6.1, 6.2
 */

import { POST, OPTIONS } from '../route'
import { NextRequest } from 'next/server'

// Mock console methods to avoid noise in test output
const originalConsoleLog = console.log
const originalConsoleError = console.error

beforeAll(() => {
  console.log = jest.fn()
  console.error = jest.fn()
})

afterAll(() => {
  console.log = originalConsoleLog
  console.error = originalConsoleError
})

describe('Contact API Route', () => {
  describe('POST /api/contact', () => {
    test('accepts valid contact form submission', async () => {
      const validData = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        inquiryType: 'general',
        urgency: 'medium',
        subject: 'Test Subject',
        message: 'This is a test message with enough content.',
        preferredContact: 'email',
        newsletter: false,
        privacyConsent: true
      }

      const request = new NextRequest('http://localhost:3000/api/contact', {
        method: 'POST',
        body: JSON.stringify(validData),
        headers: {
          'Content-Type': 'application/json'
        }
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.message).toContain('sent successfully')
    })

    test('rejects submission with invalid email', async () => {
      const invalidData = {
        name: 'John Doe',
        email: 'invalid-email',
        inquiryType: 'general',
        urgency: 'medium',
        subject: 'Test Subject',
        message: 'This is a test message.',
        preferredContact: 'email',
        privacyConsent: true
      }

      const request = new NextRequest('http://localhost:3000/api/contact', {
        method: 'POST',
        body: JSON.stringify(invalidData)
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
    })

    test('rejects submission with missing required fields', async () => {
      const incompleteData = {
        name: 'John Doe',
        email: 'john@example.com'
      }

      const request = new NextRequest('http://localhost:3000/api/contact', {
        method: 'POST',
        body: JSON.stringify(incompleteData)
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
    })

    test('rejects submission without privacy consent', async () => {
      const dataWithoutConsent = {
        name: 'John Doe',
        email: 'john@example.com',
        inquiryType: 'general',
        urgency: 'medium',
        subject: 'Test Subject',
        message: 'This is a test message.',
        preferredContact: 'email',
        privacyConsent: false
      }

      const request = new NextRequest('http://localhost:3000/api/contact', {
        method: 'POST',
        body: JSON.stringify(dataWithoutConsent)
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
    })

    test('handles malformed JSON gracefully', async () => {
      const request = new NextRequest('http://localhost:3000/api/contact', {
        method: 'POST',
        body: 'invalid json',
        headers: {
          'Content-Type': 'application/json'
        }
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.success).toBe(false)
    })

    test('validates all inquiry types', async () => {
      const inquiryTypes = ['general', 'programs', 'volunteer', 'donation', 'partnership', 'media']

      for (const inquiryType of inquiryTypes) {
        const validData = {
          name: 'John Doe',
          email: 'john@example.com',
          inquiryType,
          urgency: 'medium',
          subject: 'Test Subject',
          message: 'This is a test message.',
          preferredContact: 'email',
          privacyConsent: true
        }

        const request = new NextRequest('http://localhost:3000/api/contact', {
          method: 'POST',
          body: JSON.stringify(validData)
        })

        const response = await POST(request)
        const data = await response.json()

        expect(response.status).toBe(200)
        expect(data.success).toBe(true)
      }
    })

    test('validates all urgency levels', async () => {
      const urgencyLevels = ['low', 'medium', 'high']

      for (const urgency of urgencyLevels) {
        const validData = {
          name: 'John Doe',
          email: 'john@example.com',
          inquiryType: 'general',
          urgency,
          subject: 'Test Subject',
          message: 'This is a test message.',
          preferredContact: 'email',
          privacyConsent: true
        }

        const request = new NextRequest('http://localhost:3000/api/contact', {
          method: 'POST',
          body: JSON.stringify(validData)
        })

        const response = await POST(request)
        const data = await response.json()

        expect(response.status).toBe(200)
        expect(data.success).toBe(true)
      }
    })
  })

  describe('OPTIONS /api/contact', () => {
    test('returns CORS headers for preflight request', async () => {
      const response = await OPTIONS()

      expect(response.status).toBe(200)
      expect(response.headers.get('Access-Control-Allow-Origin')).toBe('*')
      expect(response.headers.get('Access-Control-Allow-Methods')).toContain('POST')
      expect(response.headers.get('Access-Control-Allow-Headers')).toContain('Content-Type')
    })
  })
})
