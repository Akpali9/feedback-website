
# FeedbackHub - Real-Time Feedback Collection Platform

A modern web application that allows creators to collect feedback from invitees through voice calls, SMS, and text messaging. Features a creator dashboard to manage campaigns and track responses, plus a keyboard-friendly invitee interface.

## Features

- **Voice Calls**: Make real voice calls to invitees using Twilio integration
- **SMS Messaging**: Send SMS messages and collect text responses
- **Creator Dashboard**: Manage campaigns, add invitees, and track feedback
- **Chat Interface**: Invitees respond via a simple, keyboard-friendly messaging interface
- **Real-time Feedback**: View responses as they come in
- **User Authentication**: Secure login and signup for creators

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL (Neon)
- **Authentication**: JWT with bcrypt password hashing
- **Communication**: Twilio (SMS and Voice)

## Prerequisites

Before you begin, ensure you have:

1. A Neon PostgreSQL database
2. A Twilio account with API credentials
3. Node.js and pnpm installed

## Environment Variables

Create a `.env.local` file based on `.env.example`:

```bash
# Database (Neon)
DATABASE_URL=postgresql://user:password@host:port/database

# Authentication
JWT_SECRET=your-secure-random-secret-key

# Twilio Credentials
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Getting Twilio Credentials

1. Sign up at [twilio.com](https://www.twilio.com)
2. Navigate to Account Settings to find your Account SID and Auth Token
3. Purchase a phone number or use an existing one
4. Update the `TWILIO_PHONE_NUMBER` with your Twilio phone number

## Installation & Setup

1. **Clone or download the project**

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your credentials
   ```

4. **Database Setup**
   The database schema has already been initialized. If needed, you can re-run:
   ```bash
   pnpm run db:init
   ```

5. **Start development server**
   ```bash
   pnpm dev
   ```

6. **Open in browser**
   Navigate to `http://localhost:3000`

## Usage

### For Creators

1. **Sign Up**: Create an account at `/signup`
2. **Login**: Access your dashboard at `/dashboard`
3. **Create Campaign**: Click "New Campaign" and enter your feedback question
4. **Add Invitees**: Add names and phone numbers of people to reach out to
5. **Send Communications**: 
   - Click "SMS" to send a text message
   - Click "Call" to make a voice call
6. **Track Feedback**: View all responses in real-time on the dashboard

### For Invitees

1. **Receive SMS/Call**: Get contacted about the feedback campaign
2. **Click Response Link**: Open the unique link provided in the SMS/call
3. **Answer Question**: Type your feedback in the chat interface
4. **Submit**: Press Send or use keyboard (Enter key)
5. **Confirm**: See confirmation message when feedback is submitted

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/              # Authentication endpoints
│   │   ├── campaigns/         # Campaign management
│   │   ├── calls/             # SMS/voice call endpoints
│   │   ├── invitees/          # Invitee session endpoints
│   │   └── twilio/            # Twilio webhook handlers
│   ├── dashboard/             # Creator dashboard pages
│   ├── login/                 # Login page
│   ├── signup/                # Signup page
│   ├── respond/               # Invitee response interface
│   └── page.tsx               # Landing page
├── components/
│   ├── auth/                  # Authentication forms
│   ├── dashboard/             # Dashboard components
│   └── invitee/               # Invitee interface components
├── lib/
│   ├── auth.ts                # Authentication utilities
│   ├── db.ts                  # Database queries
│   ├── twilio.ts              # Twilio integration
│   └── types.ts               # TypeScript types
├── middleware.ts              # Request middleware
└── scripts/
    └── init-db.sql            # Database schema
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login to account
- `POST /api/auth/logout` - Logout

### Campaigns
- `GET /api/campaigns` - List user's campaigns
- `POST /api/campaigns` - Create new campaign

### Invitees
- `GET /api/campaigns/[campaignId]/invitees` - List invitees
- `POST /api/campaigns/[campaignId]/invitees` - Add invitee
- `GET /api/invitees/[inviteeId]` - Get invitee session

### Feedback
- `GET /api/campaigns/[campaignId]/feedback` - Get feedback responses
- `POST /api/campaigns/[campaignId]/feedback` - Submit feedback

### Calls
- `POST /api/calls` - Initiate SMS or voice call

## Key Features Implementation

### Voice Calls
- Integrated with Twilio to make real voice calls
- Automatic TwiML response for call handling
- Call logs tracked in database

### SMS Messaging
- Send SMS messages via Twilio
- Click links in SMS to access response interface
- Track SMS delivery status

### Real-time Chat Interface
- Clean, intuitive messaging interface for invitees
- Keyboard-friendly input (use Enter to submit)
- Automatic message tracking and storage

### Secure Authentication
- Password hashing with bcrypt
- JWT token-based sessions
- HTTP-only cookies for security
- Middleware-based route protection

## Database Schema

### Users Table
- `id`, `email`, `password_hash`, `created_at`

### Campaigns Table
- `id`, `creator_id`, `title`, `question`, `created_at`

### Invitees Table
- `id`, `campaign_id`, `name`, `phone_number`, `created_at`

### Feedback Table
- `id`, `invitee_id`, `campaign_id`, `feedback_text`, `created_at`

### Call Logs Table
- `id`, `invitee_id`, `campaign_id`, `call_type`, `status`, `created_at`

## Troubleshooting

### Twilio Not Configured
If you see "Twilio is not configured" error:
- Verify all Twilio environment variables are set correctly
- Check your Twilio account has active credits
- Ensure phone numbers are in E.164 format (+1234567890)

### Database Connection Issues
- Verify DATABASE_URL is correct
- Check network connectivity to Neon
- Ensure database credentials are valid

### Authentication Issues
- Clear browser cookies if having login issues
- Verify JWT_SECRET is set and consistent
- Check browser console for specific error messages

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project however you'd like.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the API endpoint documentation
3. Check browser console for error messages
4. Verify all environment variables are correctly set
