# Deployment Guide — Vercel + Railway

## Prerequisites

1. **Vercel account** — https://vercel.com/signup
2. **Railway account** — https://railway.app/signup
3. **MongoDB Atlas** — https://cloud.mongodb.com (free tier available)
4. **Upstash Redis** — https://upstash.com (free tier available)
5. **Stripe account** — https://stripe.com (for payments)

## Step 1: Set Up MongoDB Atlas

1. Create a free cluster on MongoDB Atlas
2. Create a database user (username + password)
3. Whitelist IP addresses (or use `0.0.0.0/0` for development)
4. Get the connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/nexora?retryWrites=true&w=majority
   ```

## Step 2: Set Up Upstash Redis

1. Create a free Redis database on Upstash
2. Copy the Redis URL:
   ```
   rediss://default:<password>@xxxxx.upstash.io:6379
   ```

## Step 3: Deploy API to Railway

### 3.1 Install Railway CLI
```bash
npm install -g @railway/cli
railway login
```

### 3.2 Initialize Railway Project
```bash
cd apps/api
railway init
# Name: nexora-api
```

### 3.3 Set Environment Variables
```bash
railway variables set NODE_ENV=production
railway variables set PORT=4000
railway variables set MONGODB_URI="mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/nexora?retryWrites=true&w=majority"
railway variables set REDIS_URL="rediss://default:<password>@xxxxx.upstash.io:6379"
railway variables set JWT_ACCESS_SECRET="<generate-random-32-chars>"
railway variables set JWT_REFRESH_SECRET="<generate-random-32-chars>"
railway variables set STRIPE_SECRET_KEY="sk_live_xxxxx"
railway variables set STRIPE_WEBHOOK_SECRET="whsec_xxxxx"
railway variables set FRONTEND_URL="https://your-storefront.vercel.app"
```

### 3.4 Deploy
```bash
railway up
```

### 3.5 Get Railway URL
```bash
railway domain
# Output: https://nexora-api.up.railway.app
```

### 3.6 Seed Database
```bash
railway run pnpm seed
```

## Step 4: Deploy Storefront to Vercel

### 4.1 Install Vercel CLI
```bash
npm install -g vercel
vercel login
```

### 4.2 Initialize Vercel Project
```bash
cd apps/storefront
vercel init
# Framework: Next.js
# Root Directory: ./
# Build Command: (leave default)
# Output Directory: (leave default)
```

### 4.3 Set Environment Variables
```bash
vercel env add NEXT_PUBLIC_API_URL production
# Enter: https://nexora-api.up.railway.app

vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY production
# Enter: pk_live_xxxxx
```

### 4.4 Deploy to Production
```bash
vercel --prod
```

### 4.5 Get Storefront URL
```
https://your-storefront.vercel.app
```

## Step 5: Update API CORS

Update the API's `FRONTEND_URL` environment variable in Railway to match your Vercel deployment URL.

## Step 6: Configure Stripe Webhook

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://nexora-api.up.railway.app/api/v1/orders/webhook`
3. Select events: `checkout.session.completed`
4. Copy the webhook signing secret to Railway env: `STRIPE_WEBHOOK_SECRET`

## Step 7: Deploy Admin (Optional)

Repeat Step 4 for `apps/admin`:
```bash
cd apps/admin
vercel init
vercel env add NEXT_PUBLIC_API_URL production
# Enter: https://nexora-api.up.railway.app
vercel --prod
```

## Step 8: Update CORS

Update the API's `FRONTEND_URL` in Railway to include both storefront and admin URLs:
```
https://your-storefront.vercel.app,https://your-admin.vercel.app
```

---

## Quick Reference

| Service | URL Format |
|---|---|
| Storefront | `https://your-project.vercel.app` |
| Admin | `https://your-admin.vercel.app` |
| API | `https://nexora-api.up.railway.app` |

## Environment Variables Summary

### Railway (API)
| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | `4000` |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `REDIS_URL` | Upstash Redis URL |
| `JWT_ACCESS_SECRET` | Random 32+ char string |
| `JWT_REFRESH_SECRET` | Random 32+ char string |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret |
| `FRONTEND_URL` | Vercel storefront URL |

### Vercel (Storefront/Admin)
| Variable | Value |
|---|---|
| `NEXT_PUBLIC_API_URL` | Railway API URL |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |

---

## Troubleshooting

### Build fails on Vercel
- Ensure monorepo is configured correctly
- Check that `pnpm-lock.yaml` is committed
- Verify build command includes workspace filter

### API won't start on Railway
- Check logs: `railway logs`
- Verify all environment variables are set
- Ensure MongoDB Atlas IP whitelist includes Railway

### CORS errors
- Verify `FRONTEND_URL` matches exact Vercel URL (including https)
- Check Stripe webhook URL is correct

### Database connection fails
- Verify MongoDB Atlas connection string
- Check IP whitelist
- Ensure database user has read/write permissions
