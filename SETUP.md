# FeedbackHub Setup Guide

## Quick Start (5 minutes)

### Step 1: Get Your Database URL
1. Go to [Neon Console](https://console.neon.tech)
2. Create a new project or use existing one
3. Copy your connection string (looks like: `postgresql://user:password@...`)
4. This should already be configured if you connected Neon to v0

### Step 2: Get Twilio Credentials
1. Sign up at [Twilio.com](https://www.twilio.com/console)
2. Go to Account Settings
3. Copy your **Account SID**
4. Copy your **Auth Token**
5. Purchase a phone number (or use existing trial number)
6. Note the phone number in E.164 format (e.g., +1234567890)

### Step 3: Set Environment Variables
In the v0 sidebar, go to **Vars** and add:

```
DATABASE_URL = postgresql://...
JWT_SECRET = your-secret-random-string-here
TWILIO_ACCOUNT_SID = ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN = your-auth-token-here
TWILIO_PHONE_NUMBER = +1234567890
NEXT_PUBLIC_APP_URL = http://localhost:3000
```

For production (after deploying), update `NEXT_PUBLIC_APP_URL` to your live domain.

### Step 4: Run the App
1. Click Preview to start the dev server
2. Go to `http://localhost:3000`
3. Click "Get Started" to create your account

## What Each Part Does

### Landing Page (`/`)
- Overview of FeedbackHub
- Links to login/signup
- Feature descriptions

### Authentication (`/login`, `/signup`)
- Create new account or login
- Email and password required
- Passwords hashed with bcrypt

### Creator Dashboard (`/dashboard`)
- View all your campaigns
- Create new campaigns
- Manage invitees and feedback

### Campaign Management (`/dashboard/campaigns/[id]`)
- Add invitees with their phone numbers
- Send SMS or voice calls
- View feedback responses in real-time

### Invitee Interface (`/respond/[inviteeId]`)
- Simple chat interface
- Invitees see your question
- Type responses using keyboard
- Submit feedback

## Testing the Platform

### Without Twilio (Demo Mode)
The SMS/call buttons will appear to work but won't actually send messages without Twilio configured. Great for testing the UI!

### With Twilio Configured
1. Create a test campaign
2. Add your own phone number as an invitee
3. Click "SMS" or "Call"
4. You'll receive the message/call on your phone
5. Responses appear in dashboard immediately

## User Flows

### Creator Flow
```
Landing → Sign Up → Dashboard → Create Campaign → Add Invitees → Send SMS/Call → View Feedback
```

### Invitee Flow
```
Receive SMS → Click Link → Chat Interface → Type Response → Submit → Confirmation
```

## Important Notes

- **Phone Numbers**: Must be in E.164 format: +[country code][number]
  - USA: +12025551234
  - UK: +442071838750
  - Include country code and area code

- **Twilio Trial**: Free trial includes $15 credit, perfect for testing

- **Session Duration**: Auth tokens last 30 days

- **Database**: PostgreSQL via Neon, no setup needed if already connected

## Keyboard Shortcuts

### Invitee Chat
- **Enter**: Submit feedback
- **Shift+Enter**: New line in message

### Dashboard
- Type naturally - form fields accept keyboard input
- Tab to navigate between fields

## Deployment (When Ready)

### Deploy to Vercel
1. Click "Publish" in v0
2. Connect to GitHub
3. Set environment variables in Vercel dashboard
4. Update `NEXT_PUBLIC_APP_URL` to your domain
5. Deploy!

### Set Up Twilio Webhooks
If using voice calls in production:
1. In Twilio console, go to Phone Numbers
2. Update webhook URL to: `https://yourdomain.com/api/twilio/webhook`

## Troubleshooting

### "Twilio is not configured"
- Double-check all three Twilio variables are set
- No spaces or quotes around values
- Account SID should start with "AC"

### Database connection error
- Verify DATABASE_URL is complete
- Check v0 Neon integration status
- Ensure database hasn't been deleted

### SMS/Call not sending
- Check Twilio account has credits
- Verify phone number format (+1234567890)
- Check browser console for error details

### Can't login
- Verify you created account (not just tried to login)
- Clear browser cookies
- Check password is correct

## Next Steps

1. **Test SMS**: Send a test message to yourself
2. **Create Campaign**: Practice creating a feedback campaign
3. **Invite Someone**: Share a response link with a friend
4. **View Feedback**: See real responses come in
5. **Deploy**: Push to production when ready

---

Need help? Check README.md for detailed documentation!
