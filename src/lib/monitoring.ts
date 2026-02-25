/**
 * Monitoring and Error Tracking Utilities
 * 
 * This module provides utilities for monitoring application performance,
 * tracking errors, and logging important events.
 */

import * as Sentry from '@sentry/nextjs';

/**
 * Log an error to the monitoring system
 */
export function logError(error: Error, context?: Record<string, any>) {
  if (process.env.NODE_ENV === 'development') {
    console.error('Error:', error, context);
  }
  
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    Sentry.captureException(error, {
      extra: context,
    });
  }
}

/**
 * Log a message to the monitoring system
 */
export function logMessage(message: string, level: 'info' | 'warning' | 'error' = 'info', context?: Record<string, any>) {
  if (process.env.NODE_ENV === 'development') {
    console.log(`[${level.toUpperCase()}]`, message, context);
  }
  
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    Sentry.captureMessage(message, {
      level,
      extra: context,
    });
  }
}

/**
 * Track a custom event for analytics
 */
export function trackEvent(eventName: string, properties?: Record<string, any>) {
  if (process.env.NODE_ENV === 'development') {
    console.log('Event:', eventName, properties);
  }
  
  // Google Analytics 4
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, properties);
  }
  
  // Sentry breadcrumb
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    Sentry.addBreadcrumb({
      category: 'event',
      message: eventName,
      data: properties,
      level: 'info',
    });
  }
}

/**
 * Track page view for analytics
 */
export function trackPageView(url: string, title?: string) {
  if (process.env.NODE_ENV === 'development') {
    console.log('Page view:', url, title);
  }
  
  // Google Analytics 4
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
      page_path: url,
      page_title: title,
    });
  }
}

/**
 * Measure and track performance metrics
 */
export function trackPerformance(metricName: string, value: number, unit: string = 'ms') {
  if (process.env.NODE_ENV === 'development') {
    console.log(`Performance [${metricName}]:`, value, unit);
  }
  
  // Google Analytics 4
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'timing_complete', {
      name: metricName,
      value: Math.round(value),
      event_category: 'Performance',
    });
  }
  
  // Sentry performance monitoring
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    Sentry.metrics.distribution(metricName, value, {
      unit,
    });
  }
}

/**
 * Set user context for error tracking
 */
export function setUserContext(userId: string, email?: string, username?: string) {
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    Sentry.setUser({
      id: userId,
      email,
      username,
    });
  }
}

/**
 * Clear user context (e.g., on logout)
 */
export function clearUserContext() {
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    Sentry.setUser(null);
  }
}

/**
 * Add custom context to error reports
 */
export function setContext(key: string, value: Record<string, any>) {
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    Sentry.setContext(key, value);
  }
}

/**
 * Track Web Vitals for performance monitoring
 */
export function reportWebVitals(metric: any) {
  if (process.env.NODE_ENV === 'development') {
    console.log('Web Vital:', metric.name, metric.value);
  }
  
  // Track in analytics
  trackPerformance(metric.name, metric.value, metric.unit);
  
  // Send to Vercel Analytics (automatically handled by Next.js)
  // Send to Google Analytics
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', metric.name, {
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_category: 'Web Vitals',
      event_label: metric.id,
      non_interaction: true,
    });
  }
}
