/**
 * Rate Limiting Utility
 * 
 * Implements a simple in-memory rate limiter for API routes.
 * For production with multiple instances, consider using Redis or Vercel KV.
 */

interface RateLimitOptions {
  interval: number; // Time window in milliseconds
  uniqueTokenPerInterval: number; // Max number of unique tokens to track
}

interface RateLimitResult {
  limit: number;
  remaining: number;
  reset: number;
}

export class RateLimiter {
  private tokenCache: Map<string, number[]>;
  private interval: number;
  private uniqueTokenPerInterval: number;

  constructor(options: RateLimitOptions) {
    this.tokenCache = new Map();
    this.interval = options.interval;
    this.uniqueTokenPerInterval = options.uniqueTokenPerInterval;
  }

  /**
   * Check if a request should be rate limited
   * @param limit - Maximum number of requests allowed in the interval
   * @param token - Unique identifier for the client (IP, user ID, etc.)
   * @returns Rate limit information
   * @throws Error if rate limit is exceeded
   */
  async check(limit: number, token: string): Promise<RateLimitResult> {
    const now = Date.now();
    const tokenCount = this.tokenCache.get(token) || [];
    
    // Remove timestamps outside the current window
    const validTokens = tokenCount.filter(timestamp => timestamp > now - this.interval);
    
    // Check if limit is exceeded
    if (validTokens.length >= limit) {
      const oldestToken = validTokens[0];
      const resetTime = oldestToken + this.interval;
      
      throw new Error('Rate limit exceeded');
    }
    
    // Add current request timestamp
    validTokens.push(now);
    this.tokenCache.set(token, validTokens);
    
    // Clean up old tokens if cache is too large
    if (this.tokenCache.size > this.uniqueTokenPerInterval) {
      const oldestKey = this.tokenCache.keys().next().value;
      this.tokenCache.delete(oldestKey);
    }
    
    return {
      limit,
      remaining: limit - validTokens.length,
      reset: now + this.interval,
    };
  }

  /**
   * Reset rate limit for a specific token
   */
  reset(token: string): void {
    this.tokenCache.delete(token);
  }

  /**
   * Clear all rate limit data
   */
  clear(): void {
    this.tokenCache.clear();
  }
}

/**
 * Create a rate limiter instance
 */
export function rateLimit(options: RateLimitOptions): RateLimiter {
  return new RateLimiter(options);
}

/**
 * Get client identifier from request
 * Uses IP address or forwarded IP from proxy
 */
export function getClientIdentifier(request: Request): string {
  // Try to get IP from headers (Vercel provides this)
  const forwardedFor = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  
  if (realIp) {
    return realIp;
  }
  
  // Fallback to a generic identifier
  return 'unknown';
}

/**
 * Default rate limiter for API routes
 * 100 requests per 15 minutes
 */
export const apiRateLimiter = rateLimit({
  interval: 15 * 60 * 1000, // 15 minutes
  uniqueTokenPerInterval: 500,
});

/**
 * Strict rate limiter for sensitive operations (e.g., contact form)
 * 10 requests per minute
 */
export const strictRateLimiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500,
});
