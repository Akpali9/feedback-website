# FeedbackHub - Quick Start Guide

## Start Here! (2 minutes)

### 1. Get Environment Variables Ready

You need 6 variables (add in v0 Sidebar → Vars):

```
DATABASE_URL         → Get from Neon console
JWT_SECRET          → Any secure random string (e.g., from openssl rand -base64 32)
TWILIO_ACCOUNT_SID  → From twilio.com console
TWILIO_AUTH_TOKEN   → From twilio.com console
TWILIO_PHONE_NUMBER → Your Twilio phone number (e.g., +1234567890)
NEXT_PUBLIC_APP_URL → http://localhost:3000 (dev) or your domain (production)
```

### 2. Click Preview

The app will start automatically.

### 3. Visit the App

Go to `http://localhost:3000` and click **"Get Started"**

---

## Quick Navigation

| Page | URL | What It Does |
|------|-----|-------------|
| Landing | `/` | Homepage with features |
| Sign Up | `/signup` | Create new account |
| Login | `/login` | Sign in to account |
| Dashboard | `/dashboard` | View all your campaigns |
| New Campaign | `/dashboard/campaigns/new` | Create feedback campaign |
| Campaign Details | `/dashboard/campaigns/[id]` | Manage invitees & feedback |
| Invitee Response | `/respond/[id]` | Collect feedback (invitee side) |

---

## User Flows at a Glance

### Creator (You)
```
1. Sign Up → Create Campaign → Add Invitees → Send SMS/Call → View Feedback
```

### Invitee (Someone You Reached Out To)
```
1. Get SMS → Click Link → Type Response → Submit → Done!
```

---

## Key Features

### As a Creator:
- ✅ Create campaigns with custom questions
- ✅ Add invitees (name + phone number)
- ✅ Send SMS to invitees
- ✅ Make voice calls to invitees
- ✅ View feedback in real-time dashboard

### As an Invitee:
- ✅ Receive SMS or call with your question
- ✅ Click unique link to respond
- ✅ Type feedback using keyboard
- ✅ Press Enter to submit
- ✅ See confirmation

---

## First Time Setup (5 minutes)

### Step 1: Sign Up
1. Go to `http://localhost:3000`
2. Click "Get Started"
3. Enter email and password
4. Click "Sign Up"

### Step 2: Create Campaign
1. Click "New Campaign"
2. Enter campaign title (e.g., "Product Feedback")
3. Enter your question (e.g., "What do you think of our product?")
4. Click "Create Campaign"

### Step 3: Add Invitees
1. Enter name (e.g., "John Doe")
2. Enter phone number (e.g., +1-555-123-4567)
3. Click "Add Invitee"
4. Repeat for more people

### Step 4: Send Messages
1. Click "SMS" or "Call" next to an invitee
2. (With Twilio) They'll receive the message
3. They click the link and respond
4. See responses in "Responses" section

### Step 5: View Feedback
- All responses appear in the "Responses" section
- See who responded, when, and what they said

---

## Testing Without Twilio

SMS/Call buttons work but don't send actual messages. Perfect for testing UI!

To use real SMS/calls:
1. Get Twilio credentials (free trial includes $15)
2. Add them to environment variables
3. Test with your own phone number first

---

## Common Questions

### Q: What if I don't have Twilio?
**A:** The app still works! SMS/call buttons will appear to work but won't send real messages. Perfect for demos.

### Q: How do invitees respond?
**A:** They receive an SMS with a unique link. They click it, see your question, type their response, and submit.

### Q: Where do I see responses?
**A:** In your campaign details page under "Responses" section. Real-time updates.

### Q: Can I test without adding real invitees?
**A:** Yes! The UI works perfectly. Just add test phone numbers (they won't receive messages without Twilio).

### Q: How long do sessions last?
**A:** Auth tokens last 30 days. Invitee response links work indefinitely.

---

## Keyboard Shortcuts

### In Feedback Response
- **Enter** - Submit your feedback
- **Shift+Enter** - New line

### In Forms
- **Tab** - Move to next field
- **Shift+Tab** - Move to previous field
- **Enter** - Submit form (when on button)

---

## File You Might Need

| File | Purpose |
|------|---------|
| `.env.local` | Your environment variables (create this) |
| `SETUP.md` | Detailed setup instructions |
| `README.md` | Complete documentation |
| `DEPLOYMENT.md` | How to deploy to production |
| `PROJECT_SUMMARY.md` | Full project overview |

---

## Next Steps

### To Test the Platform:
1. ✅ Created account
2. ✅ Created campaign
3. ✅ Added invitees
4. ✅ Sent SMS (or just tested UI)
5. ✅ Viewed feedback

### To Deploy:
1. Click "Publish" in v0
2. Connect GitHub repository
3. Add environment variables in Vercel
4. Update `NEXT_PUBLIC_APP_URL` to your domain
5. Done!

---

## Need Help?

- **Setup issues?** → See `SETUP.md`
- **Detailed docs?** → See `README.md`
- **Deployment?** → See `DEPLOYMENT.md`
- **Full overview?** → See `PROJECT_SUMMARY.md`

---

## What's Been Built For You

✅ Database schema (PostgreSQL with 5 tables)
✅ Authentication system (signup, login, JWT)
✅ Creator dashboard (campaigns, invitees, feedback)
✅ Invitee interface (chat-like response collection)
✅ Twilio integration (SMS & voice calls)
✅ API endpoints (all REST endpoints)
✅ Real-time feedback tracking
✅ Keyboard-friendly interface
✅ Responsive design
✅ Deployment-ready code

---

## Ready to Collect Feedback?

**Go to http://localhost:3000 and click "Get Started"!**

---

*FeedbackHub - Collect real feedback from your audience*
