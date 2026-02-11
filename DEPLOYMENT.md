# FeedbackHub Deployment Guide

## Deploy to Vercel (Recommended)

### Option 1: Using v0 Interface
1. Click **"Publish"** button in the top right of v0
2. Follow prompts to connect GitHub repository
3. Vercel will auto-detect Next.js and configure build
4. Add environment variables in Vercel dashboard

### Option 2: Manual Deployment

#### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial FeedbackHub commit"
git push -u origin main
```

#### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repository
4. Vercel auto-detects Next.js
5. Click "Deploy"

#### Step 3: Add Environment Variables
In Vercel Dashboard → Settings → Environment Variables:

```
DATABASE_URL = [your Neon connection string]
JWT_SECRET = [your secure random string]
TWILIO_ACCOUNT_SID = [from Twilio console]
TWILIO_AUTH_TOKEN = [from Twilio console]
TWILIO_PHONE_NUMBER = [your Twilio number]
NEXT_PUBLIC_APP_URL = https://your-domain.vercel.app
```

## Production Checklist

- [ ] Update `NEXT_PUBLIC_APP_URL` to production domain
- [ ] Set strong `JWT_SECRET` (use `openssl rand -base64 32`)
- [ ] Verify all Twilio credentials
- [ ] Test SMS sending before launch
- [ ] Test voice calls before launch
- [ ] Verify database backups are enabled
- [ ] Set up monitoring/logging
- [ ] Configure custom domain (optional)
- [ ] Enable HTTPS (automatic with Vercel)

## Post-Deployment Setup

### Update Twilio Webhook URL
If using voice calls:

1. Go to Twilio Console
2. Navigate to Phone Numbers → Active Numbers
3. For each number, update:
   - Voice URL: `https://yourdomain.com/api/twilio/webhook`
   - HTTP Method: POST

### Configure Custom Domain (Optional)
1. In Vercel Dashboard → Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_APP_URL` to your domain

## Monitoring & Maintenance

### Check Deployment Status
- Vercel Dashboard shows build status
- Green checkmark = successful deployment

### View Logs
```bash
# View deployment logs in Vercel Dashboard
# Or using Vercel CLI:
vercel logs [project-name]
```

### Monitor Database
- Check Neon dashboard for connection health
- Monitor query performance
- Set up backups (Neon does this automatically)

## Troubleshooting Deployment

### Build Fails
- Check build logs in Vercel Dashboard
- Verify all dependencies are listed in `package.json`
- Ensure TypeScript compilation passes

### Environment Variables Not Working
- Verify exact variable names (case-sensitive)
- No spaces around equals signs
- Redeploy after adding variables

### Database Connection Error
- Verify `DATABASE_URL` is correct
- Check Neon database is running
- Ensure IP whitelist includes Vercel IPs

### Twilio Not Working
- Verify all three Twilio variables are set
- Check Account SID format (starts with AC)
- Verify webhook URL in Twilio console

## Rollback to Previous Version

If something breaks after deployment:

1. Vercel Dashboard → Deployments
2. Find previous working deployment
3. Click three dots → "Redeploy"

## Performance Optimization

The application is already optimized:
- ✅ Next.js 16 with Turbopack (faster builds)
- ✅ React Compiler support
- ✅ Automatic code splitting
- ✅ Image optimization
- ✅ API route caching
- ✅ Database query optimization

## Security Considerations

### What's Already Configured
- ✅ HTTPS/TLS (automatic)
- ✅ Password hashing (bcrypt)
- ✅ HTTP-only cookies
- ✅ CORS protection
- ✅ Environment variable protection

### Additional Recommendations
- Use Vercel's built-in DDoS protection
- Enable Vercel Analytics
- Set up error tracking (optional)
- Monitor auth logs
- Regular security updates

## Scaling Considerations

FeedbackHub is serverless and auto-scales:
- ✅ Vercel handles traffic spikes automatically
- ✅ Neon automatically manages database connections
- ✅ No server maintenance needed

For high-volume deployments:
- Consider Neon Pro tier for more connections
- Monitor database query performance
- Consider caching with Redis (optional)

## Backup Strategy

### Database Backups
- Neon automatically backs up daily (Pro tier)
- Manual backup: Export from Neon dashboard

### Code Backups
- GitHub repository is your backup
- Vercel keeps build history

## Domain Setup (Using Custom Domain)

### At Your Domain Registrar
1. Add Vercel DNS nameservers:
   - `ns1.vercel-dns.com`
   - `ns2.vercel-dns.com`
   - `ns3.vercel-dns.com`
   - `ns4.vercel-dns.com`

Or add CNAME records:
```
CNAME: your-domain.com → cname.vercel-dns.com
CNAME: www.your-domain.com → cname.vercel-dns.com
```

### In Vercel Dashboard
1. Add domain in Settings → Domains
2. Verify DNS configuration
3. Wait for propagation (up to 24 hours)

## Monitoring Checklist

Daily:
- [ ] Check error logs in Vercel
- [ ] Monitor database performance

Weekly:
- [ ] Review user sign-ups
- [ ] Check campaign creation trends
- [ ] Monitor Twilio costs

Monthly:
- [ ] Review analytics
- [ ] Check for security updates
- [ ] Verify backups

## Cost Estimation

### Vercel
- Pro Plan: $20/month (recommended for production)
- Includes: 100GB bandwidth, unlimited functions

### Neon
- Starter Plan: Free (development only)
- Pro Plan: $15/month (production recommended)
- Pay-as-you-go: $0.11 per 1M compute units

### Twilio
- Per SMS: ~$0.01 each
- Per call minute: ~$0.025
- Varies by country

## Getting Help

- Vercel Support: [vercel.com/support](https://vercel.com/support)
- Neon Support: [neon.tech/docs](https://neon.tech/docs)
- Twilio Support: [twilio.com/support](https://twilio.com/support)

---

**Your FeedbackHub is ready for the world!**
