# Beta Launch Checklist — Nexora Commerce

## Pre-Launch

### Infrastructure
- [ ] MongoDB Atlas cluster provisioned (production)
- [ ] Redis instance provisioned (Upstash/Railway)
- [ ] API deployed to container platform (Railway/Render/Fly.io)
- [ ] Storefront deployed to Vercel
- [ ] Admin deployed to Vercel
- [ ] DNS configured for production domain
- [ ] SSL/TLS certificates active

### Environment Variables
- [ ] `MONGODB_URI` — production MongoDB connection string
- [ ] `REDIS_URL` — production Redis connection string
- [ ] `JWT_ACCESS_SECRET` — strong random secret (32+ chars)
- [ ] `JWT_REFRESH_SECRET` — strong random secret (32+ chars)
- [ ] `STRIPE_SECRET_KEY` — production Stripe key
- [ ] `STRIPE_WEBHOOK_SECRET` — production webhook secret
- [ ] `FRONTEND_URL` — production storefront URL
- [ ] `NEXT_PUBLIC_API_URL` — production API URL
- [ ] `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — production Stripe key

### Security
- [ ] Rate limiting verified on auth endpoints
- [ ] CORS configured for production domains only
- [ ] Security headers active (HSTS, CSP-ready)
- [ ] No secrets in code or git history
- [ ] `.env.example` up to date
- [ ] Dependency audit clean (`pnpm audit`)

### Data
- [ ] Seed script run with production product data
- [ ] Admin account created (`admin@nexora.com`)
- [ ] Test orders placed and verified
- [ ] Stripe webhook tested with real events

## Launch Day

### Smoke Tests
- [ ] Homepage loads correctly
- [ ] Product listing page works
- [ ] Product detail page works
- [ ] Add to cart works
- [ ] Checkout flow works (test mode Stripe)
- [ ] Order confirmation displays correctly
- [ ] Login/register works
- [ ] Account pages load
- [ ] AI assistant responds
- [ ] Blog pages load
- [ ] Admin dashboard accessible

### Performance
- [ ] Lighthouse Performance ≥ 90 on PLP
- [ ] Lighthouse Performance ≥ 90 on PDP
- [ ] API health check responds < 100ms
- [ ] No console errors in browser

### Monitoring
- [ ] Error tracking active (Sentry or equivalent)
- [ ] Uptime monitoring configured
- [ ] API metrics endpoint accessible
- [ ] Logs flowing to aggregation service

## Post-Launch

### First 24 Hours
- [ ] Monitor error rates
- [ ] Check order flow end-to-end
- [ ] Verify Stripe webhooks processing
- [ ] Review any customer support tickets

### First Week
- [ ] Review analytics and conversion metrics
- [ ] Gather beta user feedback
- [ ] Address any critical bugs
- [ ] Plan iteration based on feedback

## Rollback Plan

If critical issues arise:
1. **Frontend:** Vercel dashboard → Promote previous deployment to Production
2. **API:** Container platform → Redeploy previous image tag
3. **Database:** No rollback — ensure migrations are backward-compatible

## Emergency Contacts

- **Technical Lead:** [Your Name]
- **DevOps:** [DevOps Contact]
- **Stripe Support:** https://support.stripe.com
- **Vercel Support:** https://vercel.com/support
