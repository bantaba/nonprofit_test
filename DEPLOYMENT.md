# Deployment Guide

This document provides comprehensive instructions for deploying the Welfare Team website to Vercel with proper configuration, monitoring, and security settings.

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager
- Vercel account (free tier is sufficient for initial deployment)
- Domain access for custom domain configuration
- Email service account (SendGrid, Resend, or AWS SES)
- Sentry account for error tracking (optional but recommended)

## Environment Variables

### Required Variables

Copy `.env.example` to `.env.local` for local development and configure the following variables in Vercel dashboard for production:

#### Application Configuration
```
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://thewelfareteaminc.org
```

#### Contact Form Configuration
```
EMAIL_SERVICE_API_KEY=your_email_service_api_key
EMAIL_FROM=noreply@thewelfareteaminc.org
EMAIL_TO=contact@thewelfareteaminc.org
```

#### Monitoring (Recommended)
```
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn
SENTRY_AUTH_TOKEN=your_sentry_auth_token
SENTRY_ORG=your_organization
SENTRY_PROJECT=welfare-team-website
```

### Optional Variables

#### Analytics
```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

#### Feature Flags
```
NEXT_PUBLIC_ENABLE_SEARCH=true
NEXT_PUBLIC_ENABLE_TESTIMONIAL_SUBMISSION=true
NEXT_PUBLIC_ENABLE_DONATIONS=false
```

## Vercel Deployment

### Initial Setup

1. **Install Vercel CLI** (optional, for CLI deployment)
   ```bash
   npm install -g vercel
   ```

2. **Connect Repository to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your Git repository (GitHub, GitLab, or Bitbucket)
   - Vercel will auto-detect Next.js configuration

3. **Configure Build Settings**
   - Framework Preset: Next.js
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)
   - Install Command: `npm install` (auto-detected)

4. **Add Environment Variables**
   - Navigate to Project Settings → Environment Variables
   - Add all required variables from `.env.example`
   - Set appropriate values for Production, Preview, and Development environments

### Deployment Configuration

The `vercel.json` file includes:

- **Security Headers**: X-Content-Type-Options, X-Frame-Options, X-XSS-Protection, Referrer-Policy
- **Cache Control**: Optimized caching for static assets and API routes
- **Rewrites**: SEO-friendly URLs for sitemap and robots.txt
- **Region**: Configured for optimal performance (iad1 - US East)

### Deploy Commands

#### Automatic Deployment (Recommended)
- Push to `main` branch → Automatic production deployment
- Push to other branches → Automatic preview deployment

#### Manual Deployment via CLI
```bash
# Deploy to production
vercel --prod

# Deploy preview
vercel
```

## Domain Configuration

### Custom Domain Setup

1. **Add Domain in Vercel**
   - Navigate to Project Settings → Domains
   - Add `thewelfareteaminc.org` and `www.thewelfareteaminc.org`

2. **Configure DNS Records**
   
   For apex domain (thewelfareteaminc.org):
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   ```

   For www subdomain:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

3. **SSL Certificate**
   - Vercel automatically provisions SSL certificates via Let's Encrypt
   - Certificates auto-renew before expiration
   - HTTPS is enforced by default

### Domain Verification

After DNS configuration:
- Propagation typically takes 24-48 hours
- Verify status in Vercel dashboard
- Test both apex and www domains

## Monitoring and Error Tracking

### Sentry Integration

1. **Create Sentry Project**
   - Sign up at [sentry.io](https://sentry.io)
   - Create new project for Next.js
   - Copy DSN and authentication token

2. **Install Sentry SDK**
   ```bash
   npm install @sentry/nextjs
   ```

3. **Initialize Sentry**
   ```bash
   npx @sentry/wizard@latest -i nextjs
   ```

4. **Configure Environment Variables**
   - Add Sentry variables to Vercel environment settings
   - Ensure `NEXT_PUBLIC_SENTRY_DSN` is set for client-side tracking

### Vercel Analytics

Vercel provides built-in analytics:
- **Web Analytics**: Page views, unique visitors, top pages
- **Speed Insights**: Core Web Vitals monitoring
- **Real User Monitoring**: Performance metrics from actual users

Enable in Project Settings → Analytics

### Performance Monitoring

Monitor these key metrics:
- **Lighthouse Score**: Target 90+ for all categories
- **Core Web Vitals**:
  - LCP (Largest Contentful Paint): < 2.5s
  - FID (First Input Delay): < 100ms
  - CLS (Cumulative Layout Shift): < 0.1
- **Time to First Byte (TTFB)**: < 600ms

## Security Configuration

### Security Headers

Configured in `vercel.json`:
- **X-Content-Type-Options**: Prevents MIME type sniffing
- **X-Frame-Options**: Prevents clickjacking attacks
- **X-XSS-Protection**: Enables browser XSS filtering
- **Referrer-Policy**: Controls referrer information
- **Permissions-Policy**: Restricts browser features

### Rate Limiting

Implement rate limiting for API routes:
```typescript
// Example: src/app/api/contact/route.ts
import { rateLimit } from '@/lib/rate-limit';

const limiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500,
});

export async function POST(request: Request) {
  try {
    await limiter.check(10, 'CACHE_TOKEN'); // 10 requests per minute
    // Handle request
  } catch {
    return new Response('Rate limit exceeded', { status: 429 });
  }
}
```

### Environment Security

- Never commit `.env.local` or `.env` files
- Use Vercel's encrypted environment variables
- Rotate API keys regularly
- Use different keys for development and production

## Deployment Checklist

### Pre-Deployment

- [ ] All tests passing (`npm test`)
- [ ] Build succeeds locally (`npm run build`)
- [ ] Environment variables configured in Vercel
- [ ] Domain DNS records updated
- [ ] SSL certificate provisioned
- [ ] Sentry project created and configured
- [ ] Email service configured and tested

### Post-Deployment

- [ ] Verify site loads at production URL
- [ ] Test all pages and navigation
- [ ] Submit contact form and verify email delivery
- [ ] Check language switching functionality
- [ ] Verify responsive design on mobile devices
- [ ] Test social sharing functionality
- [ ] Confirm analytics tracking
- [ ] Review Sentry for any errors
- [ ] Run Lighthouse audit (target 90+ scores)
- [ ] Verify Core Web Vitals in Vercel Analytics

## Rollback Procedure

If issues occur after deployment:

1. **Instant Rollback via Vercel Dashboard**
   - Navigate to Deployments
   - Find previous stable deployment
   - Click "Promote to Production"

2. **Rollback via CLI**
   ```bash
   vercel rollback
   ```

3. **Git Revert**
   ```bash
   git revert HEAD
   git push origin main
   ```

## Continuous Integration

### GitHub Actions (Optional)

Create `.github/workflows/ci.yml`:
```yaml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test
      - run: npm run build
```

## Troubleshooting

### Build Failures

- Check build logs in Vercel dashboard
- Verify all dependencies are in `package.json`
- Ensure TypeScript types are correct
- Check for missing environment variables

### Runtime Errors

- Review Sentry error reports
- Check Vercel function logs
- Verify API routes are functioning
- Test environment variable access

### Performance Issues

- Review Vercel Speed Insights
- Check image optimization settings
- Verify caching headers
- Analyze bundle size with `npm run build`

## Support and Resources

- **Vercel Documentation**: https://vercel.com/docs
- **Next.js Deployment**: https://nextjs.org/docs/deployment
- **Sentry Next.js Guide**: https://docs.sentry.io/platforms/javascript/guides/nextjs/
- **Vercel Support**: support@vercel.com

## Maintenance

### Regular Tasks

- **Weekly**: Review Sentry errors and fix critical issues
- **Monthly**: Check Core Web Vitals and performance metrics
- **Quarterly**: Update dependencies and security patches
- **Annually**: Rotate API keys and review security configuration
