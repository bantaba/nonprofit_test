# Deployment Checklist

Use this checklist to ensure all deployment configuration steps are completed correctly.

## Pre-Deployment Setup

### 1. Environment Variables Configuration

- [ ] Copy `.env.example` to `.env.local` for local development
- [ ] Configure all required environment variables in Vercel dashboard:
  - [ ] `NODE_ENV=production`
  - [ ] `NEXT_PUBLIC_SITE_URL=https://thewelfareteaminc.org`
  - [ ] `EMAIL_SERVICE_API_KEY` (SendGrid, Resend, or AWS SES)
  - [ ] `EMAIL_FROM` and `EMAIL_TO`
  - [ ] `NEXT_PUBLIC_SENTRY_DSN` (if using Sentry)
  - [ ] `SENTRY_AUTH_TOKEN` (if using Sentry)
  - [ ] `NEXT_PUBLIC_GA_MEASUREMENT_ID` (if using Google Analytics)

### 2. Sentry Setup (Optional but Recommended)

- [ ] Create Sentry account at https://sentry.io
- [ ] Create new Next.js project in Sentry
- [ ] Install Sentry SDK: `npm install @sentry/nextjs`
- [ ] Run Sentry wizard: `npx @sentry/wizard@latest -i nextjs`
- [ ] Copy DSN and auth token to environment variables
- [ ] Verify Sentry configuration files are created:
  - [ ] `sentry.client.config.ts`
  - [ ] `sentry.server.config.ts`
  - [ ] `sentry.edge.config.ts`

### 3. Email Service Setup

Choose one email service provider:

#### Option A: SendGrid
- [ ] Create SendGrid account
- [ ] Create API key with Mail Send permissions
- [ ] Verify sender email address
- [ ] Add API key to environment variables

#### Option B: Resend
- [ ] Create Resend account
- [ ] Create API key
- [ ] Verify domain
- [ ] Add API key to environment variables

#### Option C: AWS SES
- [ ] Set up AWS account
- [ ] Configure SES in your region
- [ ] Verify email addresses or domain
- [ ] Create IAM user with SES permissions
- [ ] Add credentials to environment variables

### 4. Domain Configuration

- [ ] Purchase domain (if not already owned)
- [ ] Access domain DNS settings
- [ ] Prepare to update DNS records (don't update yet)

## Vercel Deployment

### 5. Vercel Account Setup

- [ ] Create Vercel account at https://vercel.com
- [ ] Connect GitHub/GitLab/Bitbucket account
- [ ] Install Vercel GitHub app (if using GitHub)

### 6. Project Import

- [ ] Click "Add New Project" in Vercel dashboard
- [ ] Import your Git repository
- [ ] Verify framework detection (should auto-detect Next.js)
- [ ] Configure build settings:
  - [ ] Framework Preset: Next.js
  - [ ] Build Command: `npm run build`
  - [ ] Output Directory: `.next`
  - [ ] Install Command: `npm install`

### 7. Environment Variables in Vercel

- [ ] Navigate to Project Settings → Environment Variables
- [ ] Add all variables from `.env.example`
- [ ] Set environment scope for each variable:
  - [ ] Production
  - [ ] Preview (optional)
  - [ ] Development (optional)
- [ ] Save all environment variables

### 8. Initial Deployment

- [ ] Click "Deploy" to start first deployment
- [ ] Wait for build to complete (5-10 minutes)
- [ ] Check build logs for any errors
- [ ] Verify deployment at Vercel-provided URL (e.g., `your-project.vercel.app`)

### 9. Test Deployment

- [ ] Visit Vercel-provided URL
- [ ] Test all pages load correctly:
  - [ ] Home page
  - [ ] About page
  - [ ] Programs page
  - [ ] Contact page
  - [ ] Testimonials page
  - [ ] Announcements page
- [ ] Test language switching (EN/ES)
- [ ] Test contact form submission
- [ ] Test responsive design on mobile
- [ ] Check browser console for errors

## Domain Configuration

### 10. Add Custom Domain

- [ ] Navigate to Project Settings → Domains in Vercel
- [ ] Add `thewelfareteaminc.org`
- [ ] Add `www.thewelfareteaminc.org`
- [ ] Note the DNS records provided by Vercel

### 11. Update DNS Records

For apex domain (thewelfareteaminc.org):
- [ ] Add A record:
  - Type: `A`
  - Name: `@`
  - Value: `76.76.21.21`
  - TTL: `3600` (or default)

For www subdomain:
- [ ] Add CNAME record:
  - Type: `CNAME`
  - Name: `www`
  - Value: `cname.vercel-dns.com`
  - TTL: `3600` (or default)

### 12. SSL Certificate

- [ ] Wait for DNS propagation (24-48 hours)
- [ ] Verify SSL certificate is issued in Vercel dashboard
- [ ] Test HTTPS access at your domain
- [ ] Verify automatic HTTP to HTTPS redirect

## Monitoring Setup

### 13. Vercel Analytics

- [ ] Navigate to Project Settings → Analytics
- [ ] Enable Web Analytics
- [ ] Enable Speed Insights
- [ ] Verify analytics are tracking after deployment

### 14. Sentry Monitoring

- [ ] Verify Sentry is receiving events
- [ ] Test error tracking by triggering a test error
- [ ] Set up alert rules in Sentry dashboard
- [ ] Configure notification channels (email, Slack, etc.)

### 15. Uptime Monitoring (Optional)

Choose an uptime monitoring service:
- [ ] UptimeRobot (free tier available)
- [ ] Pingdom
- [ ] StatusCake
- [ ] Configure monitor for `https://thewelfareteaminc.org/api/health`
- [ ] Set up alert notifications

### 16. Google Analytics (Optional)

- [ ] Create Google Analytics 4 property
- [ ] Copy Measurement ID
- [ ] Add to environment variables
- [ ] Verify tracking in GA4 Real-Time reports

## Post-Deployment Verification

### 17. Functional Testing

- [ ] Test all navigation links
- [ ] Submit contact form and verify email receipt
- [ ] Test language switching maintains page context
- [ ] Verify social sharing buttons work
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices (iOS and Android)

### 18. Performance Testing

- [ ] Run Lighthouse audit (target 90+ scores)
- [ ] Check Core Web Vitals in Vercel Analytics:
  - [ ] LCP < 2.5s
  - [ ] FID < 100ms
  - [ ] CLS < 0.1
- [ ] Test page load times from different locations
- [ ] Verify image optimization is working

### 19. SEO Verification

- [ ] Verify sitemap is accessible: `https://thewelfareteaminc.org/sitemap.xml`
- [ ] Verify robots.txt is accessible: `https://thewelfareteaminc.org/robots.txt`
- [ ] Check meta tags on all pages
- [ ] Verify hreflang tags for multilingual content
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools

### 20. Security Verification

- [ ] Run security headers check: https://securityheaders.com
- [ ] Verify SSL certificate is valid
- [ ] Test rate limiting on contact form
- [ ] Verify no sensitive data in client-side code
- [ ] Check for exposed API keys or secrets

## Continuous Deployment

### 21. Automatic Deployments

- [ ] Verify automatic deployments on push to main branch
- [ ] Test preview deployments on pull requests
- [ ] Configure branch protection rules in GitHub
- [ ] Set up required status checks before merge

### 22. GitHub Actions (Optional)

- [ ] Verify CI workflow runs on push
- [ ] Check test results in GitHub Actions
- [ ] Review Lighthouse CI reports on PRs
- [ ] Monitor security audit results

## Documentation

### 23. Team Documentation

- [ ] Share deployment documentation with team
- [ ] Document environment variable purposes
- [ ] Create runbook for common issues
- [ ] Document rollback procedure
- [ ] Set up on-call rotation (if applicable)

### 24. Maintenance Schedule

- [ ] Schedule weekly error review in Sentry
- [ ] Schedule monthly performance review
- [ ] Schedule quarterly dependency updates
- [ ] Schedule annual security audit

## Emergency Procedures

### 25. Rollback Plan

- [ ] Document rollback procedure in DEPLOYMENT.md
- [ ] Test rollback process in preview environment
- [ ] Ensure team knows how to rollback via Vercel dashboard
- [ ] Document emergency contact information

### 26. Incident Response

- [ ] Create incident response plan
- [ ] Set up status page (e.g., status.io)
- [ ] Configure alerting thresholds
- [ ] Document escalation procedures

## Sign-Off

- [ ] Development team approval
- [ ] QA team approval (if applicable)
- [ ] Stakeholder approval
- [ ] Final go-live approval

---

## Quick Reference

### Important URLs
- Production: https://thewelfareteaminc.org
- Vercel Dashboard: https://vercel.com/dashboard
- Sentry Dashboard: https://sentry.io
- GitHub Repository: [Add your repo URL]

### Emergency Contacts
- Technical Lead: [Name and contact]
- DevOps: [Name and contact]
- Stakeholder: [Name and contact]

### Quick Commands
```bash
# Deploy to production
git push origin main

# Rollback via CLI
vercel rollback

# View logs
vercel logs [deployment-url]

# Run health check
curl https://thewelfareteaminc.org/api/health
```
