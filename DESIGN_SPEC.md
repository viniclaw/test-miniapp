# Neynar Score Checker Miniapp

## App Identity

**App Name**: NeynarScore
**Core Purpose**: Check any Farcaster user's Neynar reputation score
**Target Audience**: Farcaster users curious about their network reputation
**Primary Action**: Enter username/FID and view score with shareable image

## Farcaster User Integration

**User Display**: Hero - show user's PFP prominently with score as main visual

## Visual Identity

### Color Palette
```css
:root {
  --color-primary: #6366f1;        /* Indigo - Neynar brand color */
  --color-primary-content: #ffffff;
  --color-secondary: #8b5cf6;      /* Violet */
  --color-secondary-content: #ffffff;
  --color-accent: #f59e0b;         /* Amber for scores */
  --color-accent-content: #000000;
  --color-base-100: #0f172a;       /* Dark slate */
  --color-base-200: #1e293b;
  --color-base-300: #334155;
  --color-base-content: #f8fafc;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
}
```

### Theme Mode
- Dark mode only (crypto aesthetic)

### Typography
- Headings: Inter (clean, modern)
- Body: Inter

### Border Radius
- rounded-xl for cards
- rounded-full for buttons and badges

## Layout Architecture

### Screens
1. **Home**: Input field for username/FID, submit button
2. **Result**: Hero display of user PFP, username, and Neynar score with share button

### Navigation
- Single page app, no navigation needed
- Back button to search again

## Component Styling Guide

### Score Display
Large prominent number with color coding:
- 0.8-1.0: Green (excellent)
- 0.6-0.8: Blue (good)
- 0.4-0.6: Yellow (average)
- 0-0.4: Red (low)

### Share Integration
- Share button generates OpenGraph image with user data
- composeCast with engaging text and score

## Implementation Notes

### API Route
- POST /api/neynar-score
- Body: { username or fid }
- Response: { fid, username, displayName, pfpUrl, score }
- Uses Neynar API with server-side key

### OpenGraph Image
- Dynamic route: /api/og?fid={fid}
- 1200x630 pixels
- Shows user PFP, username, and score prominently
- Brand with NeynarScore logo

### Testing Strategy
1. Test API route with mock Neynar responses
2. Test score color calculation
3. Test OG image generation
4. Test user input validation
