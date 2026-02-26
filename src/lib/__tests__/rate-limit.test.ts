/**
 * Unit Tests for Rate Limiting
 * Validates: Requirements 6.1, 6.2
 */

import { RateLimiter, rateLimit, getClientIdentifier } from '../rate-limit'

describe('Rate Limiting', () => {
  describe('RateLimiter', () => {
    test('allows requests within limit', async () => {
      const limiter = new RateLimiter({
        interval: 60000, // 1 minute
        uniqueTokenPerInterval: 100
      })

      const result = await limiter.check(5, 'test-token')

      expect(result.limit).toBe(5)
      expect(result.remaining).toBe(4)
      expect(result.reset).toBeGreaterThan(Date.now())
    })

    test('throws error when limit exceeded', async () => {
      const limiter = new RateLimiter({
        interval: 60000,
        uniqueTokenPerInterval: 100
      })

      // Make requests up to the limit
      await limiter.check(3, 'test-token')
      await limiter.check(3, 'test-token')
      await limiter.check(3, 'test-token')

      // Next request should fail
      await expect(limiter.check(3, 'test-token')).rejects.toThrow('Rate limit exceeded')
    })

    test('tracks different tokens separately', async () => {
      const limiter = new RateLimiter({
        interval: 60000,
        uniqueTokenPerInterval: 100
      })

      const result1 = await limiter.check(5, 'token-1')
      const result2 = await limiter.check(5, 'token-2')

      expect(result1.remaining).toBe(4)
      expect(result2.remaining).toBe(4)
    })

    test('resets rate limit for specific token', async () => {
      const limiter = new RateLimiter({
        interval: 60000,
        uniqueTokenPerInterval: 100
      })

      await limiter.check(5, 'test-token')
      await limiter.check(5, 'test-token')

      limiter.reset('test-token')

      const result = await limiter.check(5, 'test-token')
      expect(result.remaining).toBe(4)
    })

    test('clears all rate limit data', async () => {
      const limiter = new RateLimiter({
        interval: 60000,
        uniqueTokenPerInterval: 100
      })

      await limiter.check(5, 'token-1')
      await limiter.check(5, 'token-2')

      limiter.clear()

      const result1 = await limiter.check(5, 'token-1')
      const result2 = await limiter.check(5, 'token-2')

      expect(result1.remaining).toBe(4)
      expect(result2.remaining).toBe(4)
    })

    test('removes old timestamps outside window', async () => {
      const limiter = new RateLimiter({
        interval: 100, // 100ms window
        uniqueTokenPerInterval: 100
      })

      await limiter.check(5, 'test-token')
      await limiter.check(5, 'test-token')

      // Wait for window to expire
      await new Promise(resolve => setTimeout(resolve, 150))

      // Should allow new requests
      const result = await limiter.check(5, 'test-token')
      expect(result.remaining).toBe(4)
    })
  })

  describe('rateLimit factory', () => {
    test('creates RateLimiter instance', () => {
      const limiter = rateLimit({
        interval: 60000,
        uniqueTokenPerInterval: 100
      })

      expect(limiter).toBeInstanceOf(RateLimiter)
    })
  })

  describe('getClientIdentifier', () => {
    test('extracts IP from x-forwarded-for header', () => {
      const request = new Request('https://example.com', {
        headers: {
          'x-forwarded-for': '192.168.1.1, 10.0.0.1'
        }
      })

      const identifier = getClientIdentifier(request)
      expect(identifier).toBe('192.168.1.1')
    })

    test('extracts IP from x-real-ip header', () => {
      const request = new Request('https://example.com', {
        headers: {
          'x-real-ip': '192.168.1.1'
        }
      })

      const identifier = getClientIdentifier(request)
      expect(identifier).toBe('192.168.1.1')
    })

    test('returns unknown when no IP headers present', () => {
      const request = new Request('https://example.com')

      const identifier = getClientIdentifier(request)
      expect(identifier).toBe('unknown')
    })

    test('prioritizes x-forwarded-for over x-real-ip', () => {
      const request = new Request('https://example.com', {
        headers: {
          'x-forwarded-for': '192.168.1.1',
          'x-real-ip': '10.0.0.1'
        }
      })

      const identifier = getClientIdentifier(request)
      expect(identifier).toBe('192.168.1.1')
    })
  })
})
