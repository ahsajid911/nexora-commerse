# Free Deployment Guide — Vercel + Render

## Prerequisites (All Free)

1. **Vercel account** — https://vercel.com/signup (Hobby plan, free)
2. **Render account** — https://render.com/signup (Free tier)
3. **MongoDB Atlas** — https://cloud.mongodb.com (Free M0 cluster)
4. **Upstash Redis** — https://upstash.com (Free tier)
5. **Stripe account** — https://stripe.com (Test mode, free)

---

## Step 1: Set Up MongoDB Atlas (Free)

1. Create account at https://cloud.mongodb.com
2. Create a **free M0 cluster** (Shared, 512MB)
3. Create database user:
   - Database Access → Add New User
   - Username: `nexora`
   - Password: (generate a secure password)
4. Whitelist IPs:
   - Network Access → Add IP Address
   - Add `0.0.0.0/0` (allow all - needed for Render)
5. Get connection string:
   - Overview → Connect → Connect your application
   - Copy the connection string
   - Replace `<password>` with your password
   ```
   mongodb+srv://nexora:<password>@cluster0.xxxxx.mongodb.net/nexora?retryWrites=true&w=majority
   ```

---

## Step 2: Set Up Upstash Redis (Free)

1. Create account at https://upstash.com
2. Create a **new Redis database**
   - Region: Choose closest to your users
   - Plan: Free
3. Copy the Redis URL:
   ```
   rediss://default:<password>@xxxxx.upstash.io:6379
   ```

---

## Step 3: Deploy API to Render (Free)

### 3.1 Create Render Account
- Sign up at https://render.com

### 3.2 Create New Web Service
1. Click **New** → **Web Service**
2. Connect your GitHub repo
3. Configure:
   - **Name:** `nexora-api`
   - **Region:** Oregon (or closest)
   - **Branch:** `main`
   - **Runtime:** Docker
   - **Dockerfile Path:** `apps/api/Dockerfile`
   - **Docker Context:** `.`

### 3.3 Set Environment Variables
Add these in Render dashboard:

```
NODE_ENV=production
PORT=4000
MONGODB_URI=mongodb+srv://nexora:<password>@cluster0.xxxxx.mongodb.net/nexora?retryWrites=true&w=majority
REDIS_URL=rediss://default:<password>@xxxxx.upstash.io:6379
JWT_ACCESS_SECRET=<generate-random-32-chars>
JWT_REFRESH_SECRET=<generate-random-32-chars>
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
FRONTEND_URL=https://your-storefront.vercel.app
```

### 3.4 Generate JWT Secrets
Run locally:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Run twice to get both secrets.

### 3.5 Deploy
Click **Create Web Service** → Wait for deploy

### 3.6 Get Render URL
Your API will be at:
```
https://nexora-api.onrender.com
```

### 3.7 Seed Database
In Render dashboard → Shell:
```bash
pnpm seed
```

---

## Step 4: Deploy Storefront to Vercel (Free)

### 4.1 Install Vercel CLI
```bash
npm install -g vercel
vercel login
```

### 4.2 Deploy from Root
```bash
cd apps/storefront
vercel
```

Follow prompts:
- Framework: Next.js
- Root Directory: `./`
- Build Command: (accept default)
- Output Directory: (accept default)

### 4.3 Set Environment Variables
```bash
vercel env add NEXT_PUBLIC_API_URL production
# Enter: https://nexora-api.onrender.com

vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY production
# Enter: pk_test_xxxxx (from Stripe test mode)
```

### 4.4 Deploy to Production
```bash
vercel --prod
```

### 4.5 Get Vercel URL
```
https://your-project.vercel.app
```

---

## Step 5: Deploy Admin to Vercel (Free)

Repeat Step 4 for `apps/admin`:
```bash
cd apps/admin
vercel
vercel env add NEXT_PUBLIC_API_URL production
# Enter: https://nexora-api.onrender.com
vercel --prod
```

---

## Step 6: Update Render CORS

In Render dashboard → Environment → Update:
```
FRONTEND_URL=https://your-storefront.vercel.app,https://your-admin.vercel.app
```

---

## Step 7: Configure Stripe Webhook

1. Go to https://dashboard.stripe.com/test/webhooks
2. Add endpoint: `https://nexora-api.onrender.com/api/v1/orders/webhook`
3. Select events: `checkout.session.completed`
4. Copy signing secret to Render: `STRIPE_WEBHOOK_SECRET`

---

## Free Tier Limits

| Service | Free Limit | What It Means |
|---|---|---|
| **Vercel** | 100GB bandwidth/mo | ~100K page views |
| **Render** | 750 hrs/mo | App sleeps after 15min inactivity, cold start ~30s |
| **MongoDB Atlas** | 512MB storage | ~10K products with images |
| **Upstash** | 10K commands/day | ~1K active users |
| **Stripe** | Unlimited test | No fees in test mode |

---

## Cold Start Handling

Render free tier sleeps after 15 min of inactivity. First request takes ~30s.

**Options:**
1. **UptimeRobot** (free) — Ping your API every 5 min to keep it awake
   - Sign up at https://uptimerobot.com
   - Add HTTP monitor: `https://nexora-api.onrender.com/api/v1/health`
   - Set interval: 5 minutes

2. **Accept cold starts** — First visitor waits, subsequent requests are fast

---

## Quick Reference

| Service | Free URL |
|---|---|
| Storefront | `https://your-project.vercel.app` |
| Admin | `https://your-admin.vercel.app` |
| API | `https://nexora-api.onrender.com` |

---

## Troubleshooting

### Render build fails
- Check build logs in Render dashboard
- Ensure `pnpm-lock.yaml` is committed
- Verify Dockerfile path is correct

### MongoDB connection fails
- Check IP whitelist includes `0.0.0.0/0`
- Verify username/password in connection string
- Ensure cluster is running (not paused)

### CORS errors
- Update `FRONTEND_URL` in Render to include all frontend URLs
- Must include `https://` prefix

### Vercel build fails
- Ensure monorepo is configured
- Check that `pnpm-lock.yaml` is committed
- Verify build command uses workspace filter

---

## Cost Summary

| Service | Monthly Cost |
|---|---|
| Vercel | $0 |
| Render | $0 |
| MongoDB Atlas | $0 |
| Upstash Redis | $0 |
| Stripe | $0 (test mode) |
| **Total** | **$0** |

You can upgrade individual services as you grow!
