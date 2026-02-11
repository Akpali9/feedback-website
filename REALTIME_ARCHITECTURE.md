# Real-Time Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     FeedbackHub Real-Time System                │
└─────────────────────────────────────────────────────────────────┘

                    CREATOR SIDE
┌──────────────────────────────┐
│   Creator Dashboard          │
│  ┌────────────────────────┐  │
│  │  FeedbackList          │  │   Polls every 2 seconds
│  │  ✓ Real-time updates   │──┼──────────────┐
│  │  ✓ New count badge     │  │              │
│  │  ✓ Ring highlights     │  │              │
│  └────────────────────────┘  │              │
│                              │              │
│  ┌────────────────────────┐  │              │
│  │  InviteesList          │  │   Polls every 2 seconds
│  │  ✓ Status updates      │──┼──────────────┤
│  │  ✓ Response counter    │  │              │
│  │  ✓ Green highlights    │  │              │
│  └────────────────────────┘  │              │
└──────────────────────────────┘              │
                                             │
                                             ▼
                    ┌──────────────────────────────────┐
                    │   Next.js API Routes             │
                    │                                  │
                    │  GET  /api/campaigns/[id]/feedback
                    │  POST /api/campaigns/[id]/feedback
                    │  GET  /api/campaigns/[id]/invitees
                    │                                  │
                    │  ✓ Real-time data fetching       │
                    │  ✓ Smart update detection        │
                    └──────────────────────────────────┘
                                             │
                                             ▼
                    ┌──────────────────────────────────┐
                    │   PostgreSQL (Neon)              │
                    │                                  │
                    │  ✓ feedback table                │
                    │  ✓ invitees table                │
                    │  ✓ campaigns table               │
                    │                                  │
                    │  Data updated instantly          │
                    └──────────────────────────────────┘
                                             ▲
                                             │
                                             │
                    INVITEE SIDE
                ┌──────────────────────────┐
                │  Response Page           │
                │  ┌──────────────────┐   │
                │  │ Chat Interface   │   │
                │  │ Question: ...    │   │
                │  │ [Text Input]     │   │
                │  │ [Submit Button]  │   │
                │  └──────────────────┘   │
                │                         │
                │ User types response     │
                │ Clicks Send             │
                │ Feedback submitted ────┘
                └──────────────────────────┘
```

## Data Flow - Feedback Submission

```
Timeline of Events:
┌─────────────────────────────────────────────────────────────┐

1. Invitee submits feedback
   └─ POST /api/campaigns/[id]/feedback
      └─ Database: INSERT into feedback table
         └─ ✓ Feedback stored

2. Creator's browser polls (every 2 seconds)
   └─ GET /api/campaigns/[id]/feedback
      └─ API returns all feedback
         └─ Component detects NEW feedback

3. FeedbackList component updates
   └─ New item at top of list
      └─ Ring effect animation
         └─ "+1 new" badge appears

4. User sees feedback instantly
   └─ Max 2 second delay
      └─ Ring fades out after animation

└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy with Real-Time

```
App Layout
│
├─ page.tsx (Landing)
│
├─ login/page.tsx
│
├─ dashboard/
│   └─ page.tsx
│      │
│      ├─ Sidebar
│      │
│      └─ CampaignsList
│         │
│         └─ CampaignDetail [REAL-TIME]
│            │
│            ├─ AddInvitee
│            │
│            ├─ InviteesList [REAL-TIME]
│            │  └─ useRealtimeInvitees()
│            │     └─ Polls every 2 seconds
│            │        ✓ Status changes
│            │        ✓ Response counters
│            │
│            └─ FeedbackList [REAL-TIME]
│               └─ useRealtimeFeedback()
│                  └─ Polls every 2 seconds
│                     ✓ New feedback
│                     ✓ Animated highlights
│
└─ respond/[inviteeId]/
   └─ page.tsx
      └─ ChatInterface
         └─ Submit feedback to database
```

## Real-Time Polling Cycle

```
                    Start Cycle
                        │
                        ▼
                    ┌─────────┐
                    │ Fetch   │ (GET API)
                    │ Data    │
                    └────┬────┘
                         │
                         ▼
                ┌─────────────────────┐
                │ Compare with        │
                │ Previous Data       │
                └────┬────────────────┘
                     │
         ┌───────────┴──────────┐
         │                      │
         ▼                      ▼
    [New Data]             [Same Data]
         │                      │
         ▼                      ▼
    ┌─────────┐          [Skip Update]
    │ Update  │
    │ State   │
    └────┬────┘
         │
         ▼
    ┌──────────────┐
    │ Rerender     │
    │ Component    │
    │ - Show badge │
    │ - Ring effect│
    │ - Highlight  │
    └────┬─────────┘
         │
         ▼
    ┌──────────────┐
    │ Wait 2s      │
    │ (Interval)   │
    └────┬─────────┘
         │
         └──────────────┐
                        │
                        ▼
                   [Repeat Cycle]
```

## Polling Intervals

```
Time ────┬────────┬────────┬────────┬────────┬────────┐
         │        │        │        │        │        │
         ▼        ▼        ▼        ▼        ▼        ▼
      Fetch    Fetch    Fetch    Fetch    Fetch    Fetch
      (API)    (API)    (API)    (API)    (API)    (API)
      │
      └─ Response in ~100-500ms
      
    0s    2s    4s    6s    8s   10s   12s

Default polling: Every 2 seconds
Config:          0 to 10,000 milliseconds
Latency:         Network dependent
Total delay:     Polling interval + Network latency
                 (Typical: 2-2.5 seconds)
```

## Update Detection Logic

```
Current State:        New Data:            Action:
┌─────────────┐       ┌─────────────┐     ┌────────────────┐
│ Feedback 3  │       │ Feedback 4  │     │ New item found │
│ John Doe    │       │ Alice Brown │     │ Update state   │
│ 5 min ago   │       │ 1 sec ago   │     │ Show badge     │
│             │       │             │     │ Ring effect    │
│ Jane Smith  │       │ John Doe    │     │ Rerender       │
│ 10 min ago  │       │ 5 min ago   │     │ Increment count│
│             │       │             │     └────────────────┘
│ Bob Lee     │       │ Jane Smith  │
│ 15 min ago  │       │ 10 min ago  │
└─────────────┘       │             │
                      │ Bob Lee     │
                      │ 15 min ago  │
                      └─────��───────┘

Difference: +1 new item (Alice Brown)
Result: setState([...newData])
UI: Feedback count: 3 → 4, Badge: +1 new
```

## Hook Integration Flow

```
Component Render
      │
      ▼
useRealtimeFeedback(campaignId)
      │
      ├─ useState(feedback)
      ├─ useState(loading)
      ├─ useState(newCount)
      │
      ├─ useEffect (initial fetch)
      │  └─ fetchFeedback()
      │
      ├─ useEffect (setup polling)
      │  └─ setInterval(() => fetchFeedback(), 2000)
      │
      └─ Return { feedback, loading, newCount, ... }
           │
           ▼
      Component Receives Props
           │
           ▼
      Render JSX with:
      - Current feedback list
      - New count badge
      - Ring highlights
      - Status indicators
           │
           ▼
      [User sees real-time updates]
```

## WebSocket (Optional Future)

```
Current: Polling Architecture
┌────────────────────────────────┐
│ Creator Browser (every 2s)     │
│ GET /api/campaigns/[id]/feedback│
└────────────────────────────────┘

Future: WebSocket Architecture (optional)
┌─────────────────────────────────┐
│ Creator Browser                 │
│ socket.on('new-feedback')      │
└──────────────┬──────────────────┘
               │ (instant)
               ▼
        WebSocket Server
               │ (broadcast)
               ▼
        Database Event Listener
               │
               ▼
        All subscribed clients
        (instant <100ms)
```

## Performance Metrics

```
Polling Approach (Current):
├─ API Calls: 1 every 2 seconds = 30/minute
├─ Network: ~1-2 KB per request
├─ CPU: Minimal (compare + update)
├─ Server Load: Very low
├─ Latency: 2-2.5 seconds
├─ Works with: Serverless
└─ Battery: Low impact

WebSocket Approach (Optional):
├─ API Calls: 1 connection + events
├─ Network: <100 bytes per event
├─ CPU: Moderate (socket listening)
├─ Server Load: Medium (persistent)
├─ Latency: <100ms
├─ Works with: Node.js servers
└─ Battery: Medium impact
```

## Deployment Architecture

```
Vercel (Frontend)
├─ Next.js App
├─ React Components
├─ Polling Hooks
└─ API Routes

    │
    ├─────────────┬──────────────┤
    │             │              │
    ▼             ▼              ▼
 Neon         AWS (Optional) Docker (Optional)
PostgreSQL    Twilio           Socket Server
Database      (SMS/Calls)       (Future)
```

## Monitoring Real-Time Status

```
Browser DevTools Network Tab:
┌─────────────────────────────────┐
│ GET /api/campaigns/[id]/feedback │
│ Status: 200 OK                  │
│ Time: 145ms                     │
│ Size: 2.3 KB                    │
└─────────────────────────────────┘

Console Logs:
[v0] Invitee status changed: 1
[v0] New feedback detected: 1
[v0] Real-time feedback received

Page Indicators:
🟢 Real-time (polling active)
+2 new (new items count)
✓ 3 responded (invitee status)
```

This architecture ensures real-time updates work seamlessly in production!
