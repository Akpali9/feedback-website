# Real-Time Features Documentation

FeedbackHub now includes full real-time capabilities with live updates across the entire application.

## Architecture

### Real-Time Polling System

The application uses **intelligent polling** to deliver real-time updates without requiring complex WebSocket infrastructure:

- **Polling Interval**: 2 seconds (fast enough for instant feedback perception)
- **Smart Updates**: Only new/changed items trigger UI updates
- **No Server State**: Works perfectly with serverless deployments
- **Battery Efficient**: Configurable intervals for mobile optimization

### Hooks for Real-Time Data

#### `useRealtimeFeedback(campaignId: string, enabled: boolean)`

Monitors feedback submissions in real-time:

```typescript
const { feedback, loading, newCount, resetNewCount, refetch } = useRealtimeFeedback(campaignId);

// feedback: Array<Feedback> - All feedback items
// loading: boolean - Initial load state
// newCount: number - Count of newly received feedback
// resetNewCount: () => void - Reset the counter
// refetch: () => Promise - Manual refetch trigger
```

**Features:**
- Automatically detects new feedback items
- Shows badge with new count (`+3 new`)
- Highlights newly added feedback with ring effect
- Auto-refreshes every 2 seconds

#### `useRealtimeInvitees(campaignId: string, enabled: boolean)`

Monitors invitee status changes (pending → responded → called):

```typescript
const { invitees, loading, updatedCount, resetUpdatedCount, refetch } = useRealtimeInvitees(campaignId);

// invitees: Array<Invitee> - All invitees with status
// updatedCount: number - Count of status changes
```

**Features:**
- Tracks response status in real-time
- Highlights responded invitees in green
- Shows response count badge
- Disables send button for already-responded invitees

## UI Components with Real-Time

### FeedbackList Component

Live feedback dashboard with:
- Real-time feedback counter
- Visual indicators for new responses
- Animated new-count badge
- Ring highlight on latest feedback
- Real-time vs cached data display

**Status Indicators:**
- 🟢 Real-time badge - Active polling
- `+X new` badge - New feedback received
- Ring effect - Visual feedback for latest item

### InviteesList Component

Live invitee tracking with:
- Response status badges (Responded, Called)
- Real-time response counter
- Updated count notifications
- Green background for responded invitees
- Smart button disable on completion

## Visual Indicators

### Feedback List
```
┌─ Feedback (5)               Real-time  +2 new ─┐
├────────────────────────────────────────────────┤
│ ⭐ John Doe                                    │  <- Ring effect (new)
│ Just now                                       │
│ "Great product, love the UX!"                  │
└────────────────────────────────────────────────┘
```

### Invitees List
```
┌─ Total: 5      ✓ 3 responded  +1 updated ─┐
├──────────────────────────────────────────┤
│ Jane Smith                                │
│ +1-555-1234  [Responded]                 │
│ [SMS] [Call] (disabled)                  │
└──────────────────────────────────────────┘
```

## Performance Optimizations

### 1. Intelligent Update Detection
- Only fetches when data actually changes
- Skips unnecessary re-renders
- Tracks previous state to detect deltas

### 2. Efficient Polling
- 2-second intervals (not too aggressive)
- Automatic cleanup on component unmount
- Configurable per-component intervals

### 3. UI Optimization
- Ring effects fade out after 500ms
- Badge animations are smooth
- Status colors use CSS transitions
- No layout shift on updates

## Configuration

### Custom Polling Interval

To customize polling interval, edit the `useRealtimeFeedback` or `useRealtimeInvitees` hooks:

```typescript
// In hooks/use-realtime-feedback.ts
// Change this line:
pollingIntervalRef.current = setInterval(() => {
  fetchFeedback();
}, 2000); // ← Change value here (in milliseconds)
```

### Disable Real-Time (Use Refresh Button)

If you prefer manual refresh instead of auto-polling:

```typescript
// In components/dashboard/feedback-list.tsx
const { feedback } = useRealtimeFeedback(campaignId, false); // disabled
// Manually call: fetchFeedback() when needed
```

## Real-Time Flow

### Feedback Submission Flow

```
Invitee Types Response
        ↓
POST /api/campaigns/[id]/feedback
        ↓
Database Stores Feedback
        ↓
API Returns Success
        ↓
(Creator's browser polls every 2s)
        ↓
New Feedback Detected
        ↓
FeedbackList Component Updates
        ↓
Ring Effect & Badge Animation
```

### Invitee Status Update Flow

```
Invitee Submits Response
        ↓
Feedback Record Created
        ↓
(Creator's browser polls every 2s)
        ↓
Invitee Status Changes: pending → responded
        ↓
InviteesList Component Updates
        ↓
Background Color Changes to Green
        ↓
Response Counter Updates
```

## Browser Support

Real-time features work on:
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers
- ✅ All devices with Internet connection

## Testing Real-Time Features

### Test in Development

1. Open campaign in one browser tab
2. Open invitee response page in another tab
3. Submit feedback
4. Watch FeedbackList update in real-time (2s delay max)
5. Response status changes in InviteesList instantly

### Manual Testing Steps

```
1. Create campaign with question
2. Add 3 invitees
3. Open creator dashboard in Tab A
4. Open response page in Tab B
5. Submit feedback in Tab B
6. Observe instant update in Tab A
7. Check new count badge and ring effect
```

## Future Enhancements

Potential real-time upgrades:
- Socket.IO integration for sub-second updates
- Server-Sent Events (SSE) for one-way real-time
- Optimistic updates for better perceived performance
- Real-time typing indicators
- Live call status notifications

## Troubleshooting

### Real-time not working?

1. Check browser console for errors
2. Verify API endpoints are responding
3. Ensure campaign ID is correct
4. Check network tab for fetch requests
5. Clear browser cache and reload

### Updates too slow?

- Reduce polling interval (but increases server load)
- Check network latency
- Verify browser is in focus (some browsers throttle)

### Updates too fast (causing lag)?

- Increase polling interval
- Check browser's CPU usage
- Consider memoizing components
- Profile with React DevTools
