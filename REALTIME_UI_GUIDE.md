# Real-Time UI Guide

## Visual Indicators & Components

### 1. Feedback List - Real-Time Display

#### Empty State
```
┌─────────────────────────────────────────┐
│                                         │
│    💬 (Message icon)                   │
│                                         │
│    No feedback yet                      │
│                                         │
│    🔴 Responses appear instantly       │
│                                         │
└─────────────────────────────────────────┘
```

#### With Feedback (Real-Time Active)
```
┌──────────────────────────────────────────────────────────┐
│  Feedback (5)          🟢 Real-time    +2 new           │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ╔══════════════════════════════════════════════════╗  │  <- Ring effect
│  ║  John Smith                                      ║  │     (highlights
│  ║  Just now                                        ║  │      new items)
│  ║  "Love your product, great customer service!"   ║  │
│  ╚══════════════════════════════════════════════════╝  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Jane Doe                                        │  │
│  │  2 minutes ago                                   │  │
│  │  "Good, but needs improvement in UX"            │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Alice Johnson                                   │  │
│  │  5 minutes ago                                   │  │
│  │  "Amazing experience overall"                    │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
└──────────────────────────────────────────────────────────┘

Status Badges:
🟢 Real-time   = Polling is active
+2 new         = 2 new responses since last refresh
```

### 2. Invitees List - Real-Time Tracking

#### Empty State
```
┌─────────────────────────────────────────┐
│                                         │
│    📞 (Phone icon)                     │
│                                         │
│    No invitees yet                      │
│                                         │
│    Add invitees to start               │
│                                         │
└─────────────────────────────────────────┘
```

#### With Invitees (Real-Time Updates)
```
┌──────────────────────────────────────────────────────────┐
│  Total: 5      ✓ 3 responded    +1 updated              │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ╔══════════════════════════════════════════════════╗  │  <- Green
│  ║  Jane Smith                                      ║  │     background
│  ║  +1-555-1234  [Responded]                       ║  │     (responded)
│  ║  [SMS]  [Call]  (buttons disabled)              ║  │
│  ╚══════════════════════════════════════════════════╝  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  John Doe                                        │  │
│  │  +1-555-5678  [Called]                          │  │
│  │  [SMS]  [Call]  (buttons disabled)              │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Bob Wilson                                      │  │
│  │  +1-555-9999  [Pending]                         │  │
│  │  [SMS✓]  [Call✓]  (buttons enabled)            │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
└──────────────────────────────────────────────────────────┘

Status Indicators:
✓ 3 responded     = How many have responded
+1 updated        = Recent status changes
[Responded]       = Response badge (green)
[Called]          = Called badge (yellow)
```

## Animated Elements

### Ring Effect Animation (New Feedback)

```
Frame 1 (0ms):        Frame 2 (250ms):       Frame 3 (500ms):
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│ ╔════════╗   │      │ ╔════════╗   │      │ ┌──────────┐ │
│ ║  Card  ║───┼─ ◯   │ ║  Card  ║───┼─ ◯   │ │  Card  │ │
│ ╚════════╝   │      │ ╚════════╝   │      │ └──────────┘ │
│              │      │              │      │              │
└──────────────┘      └──────────────┘      └──────────────┘

Ring expanding   Ring fading      Ring gone
(Opacity 1)      (Opacity 0.5)    (Opacity 0)
```

### New Count Badge Animation

```
Without new items:    With new items:       Pulsing animation:
[Real-time]          [Real-time] [+2 new]  [Real-time] [+2 new]
(solid color)        (solid color)         (pulsing effect)
                                           └─ Draws attention
```

### Status Update Highlight

```
Before Response:
┌────────────────────┐
│  Jane Doe          │
│  +1-555-1234       │
│  [SMS] [Call]      │
└────────────────────┘

After Response (with animation):
┌────────────────────┐
│  Jane Doe          │  <- Background
│  +1-555-1234       │     transitions to
│  [SMS] [Call]      │     green
│  [Responded]       │
└────────────────────┘
```

## Color System

### Status Colors

```
Pending (Normal):
┌─────────────┐
│ White/Gray  │
│ Full access │
└─────────────┘

Responded (Green):
┌─────────────┐
│ #F0FDF4     │  Background
│ #15803D     │  Text
│ Limited     │  Buttons disabled
│ access      │
└─────────────┘

Called (Yellow):
┌─────────────┐
│ #FEFCE8     │  Background
│ #B45309     │  Text
│ Some access │
└─────────────┘

Real-Time Indicator:
┌─────────────┐
│ #DCFCE7     │  Background
│ #16A34A     │  Text/Icon
│ Status      │
└─────────────┘

New Count Badge:
┌─────────────┐
│ #DBEAFE     │  Background
│ #1D4ED8     │  Text
│ New items   │
└─────────────┘
```

## Interactive Elements

### Button States

#### SMS/Call Button Variations

```
Enabled (Normal):
┌─────────────────┐
│ 📞 Call         │
│ Hover: darker   │
│ Click: pressed  │
└─────────────────┘

Disabled (After Response):
┌─────────────────┐
│ 📞 Call         │
│ Opacity: 0.5    │
│ Cursor: not     │
│ disabled        │
└─────────────────┘

Loading:
┌─────────────────┐
│ ⏳ Sending...   │
│ Disabled: true  │
└─────────────────┘
```

## Response Status Badges

### Badge Styles

```
Responded Badge:
┌──────────────┐
│ ✓ Responded  │  Green background
│ #10B981      │  White text
└──────────────┘

Called Badge:
┌──────────────┐
│ 📞 Called    │  Yellow background
│ #F59E0B      │  Dark text
└──────────────┘

Pending (No Badge):
┌──────────────┐
│ -            │  Just name/phone
│ Full buttons │
└──────────────┘
```

## Layout Responsive Design

### Desktop View (1024px+)
```
┌──────────────────────────────────────────────────────┐
│ Dashboard                                            │
├──────┬────────────────────────────────────────────────┤
│      │ Campaign Details                              │
│ Side │ ┌──────────────────┐  ┌─────────────────────┐ │
│ bar  │ │ Add Invitee Form │  │ Feedback List       │ │
│      │ └──────────────────┘  └─────────────────────┘ │
│      │                                               │
│      │ ┌──────────────────────────────────────────┐  │
│      │ │ Invitees List                            │  │
│      │ └──────────────────────────────────────────┘  │
└──────┴──��─────────────────────────────────────────────┘
```

### Tablet View (768px+)
```
┌──────────────────────────────┐
│ Dashboard                    │
├──────┬───────────────────────┤
│      │ Campaign Details      │
│ Side │                       │
│ bar  │ Add Invitee Form      │
│      │                       │
│      │ Invitees & Feedback   │
│      │ (Stacked)             │
└──────┴───────────────────────┘
```

### Mobile View (<768px)
```
┌─────────────┐
│ Dashboard   │
├─────────────┤
│             │
│ Add Invitee │
│             │
│ Invitees    │
│             │
│ Feedback    │
│             │
└─────────────┘
```

## Accessibility Features

### Screen Reader Support

```
Feedback Item:
"John Smith, just now, responded: Love your product"

Invitee Item:
"Jane Doe, +1-555-1234, status: Responded, 
 SMS button disabled, Call button disabled"

Status Badges:
"2 new responses" (aria-label)
"3 responded" (aria-label)
```

### Keyboard Navigation

```
Tab Order:
1. SMS Button (Invitee)
2. Call Button (Invitee)
3. Next Invitee SMS Button
4. Next Invitee Call Button
5. ... (cycles through invitees)

Disabled buttons: Skipped in tab order
Feedback items: Not interactive (read-only)
```

### Color Contrast

```
Text on Green (Responded):
#15803D text on #F0FDF4 background
Contrast Ratio: 7.2:1 ✓ WCAG AAA

Text on Yellow (Called):
#B45309 text on #FEFCE8 background
Contrast Ratio: 6.8:1 ✓ WCAG AAA

Text on White (Normal):
#374151 text on #FFFFFF background
Contrast Ratio: 8.1:1 ✓ WCAG AAA
```

## Real-Time Notifications

### Toast/Alert Messages

```
Success Message:
┌─────────────────────────────┐
│ ✓ SMS sent successfully!    │
│ Expires in 5 seconds        │
└─────────────────────────────┘

Error Message:
┌─────────────────────────────┐
│ ✗ Failed to send SMS        │
│ Please try again            │
└─────────────────────────────┘

Info Message:
┌─────────────────────────────┐
│ ℹ 2 new responses received  │
│ Swipe to dismiss            │
└─────────────────────────────┘
```

## Live Demo Walkthrough

### Step-by-Step Visual

1. **Dashboard Opens**
   - Real-time badge shows: 🟢 Real-time
   - 0 feedback items
   - 5 pending invitees

2. **First Response Submitted**
   - Ring effect appears on new item
   - Badge shows: +1 new
   - Count updates: Feedback (1)

3. **Second Response Submitted**
   - Second ring effect
   - Badge shows: +2 new
   - Count updates: Feedback (2)
   - Invitee status changes: 1 responded

4. **User Acknowledges**
   - Click badge or refresh
   - Ring effects fade
   - Badge resets: ✓ 3 responded

5. **Continuous Polling**
   - Every 2 seconds: fetch latest
   - Compare with previous state
   - Update only if changed
   - Keep polling while on page

This creates a seamless real-time experience!
