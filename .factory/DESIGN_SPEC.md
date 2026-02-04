# Design Specification Template

This document is generated dynamically based on user's logo, answers, and app requirements. The AI MUST fill this out before implementing any UI code.

> **CRITICAL**: Vini apps run inside a **miniapp frame** in Warpcast/Base App. Design for this constrained mobile viewport, not a full browser. Every app has access to the user's Farcaster identity (PFP, username, fid) and typically launches a token.

---

## App Identity

**App Name**: [from prompt]
**Core Purpose**: [one sentence]
**Target Audience**: [who uses this]
**Primary Action**: [the ONE thing users do most]
**App Token**: $[TOKEN_SYMBOL] - [brief token utility description]

---

## Farcaster User Integration

Every Vini app has access to the current user via `useMiniapp()`:

```tsx
const { context } = useMiniapp();
const user = context.user;
// user.fid, user.username, user.displayName, user.pfpUrl, user.bio
```

### How to Feature the User

Choose how prominently to display the user's identity:

- [ ] **Hero**: User's PFP + name as main visual (social apps, profiles, games with leaderboards)
- [ ] **Subtle**: Small PFP in corner/header (utility apps, tools)
- [ ] **Contextual**: Show only when relevant (results, achievements, transactions)

### User Display Component Pattern

```tsx
// Compact user badge
<div className="flex items-center gap-2">
  <img src={user.pfpUrl} className="w-8 h-8 rounded-full" />
  <span className="font-medium">@{user.username}</span>
</div>

// Hero user card
<div className="flex flex-col items-center py-6">
  <img src={user.pfpUrl} className="w-20 h-20 rounded-full ring-4 ring-primary" />
  <h2 className="text-xl font-bold mt-3">{user.displayName}</h2>
  <p className="text-base-content/60">@{user.username}</p>
</div>
```

---

## Visual Identity

### Color Palette

Extract from logo and user preferences. Define ALL of these:

```css
/* Primary - Main brand color */
--color-primary: #[extracted from logo or user choice];
--color-primary-content: #[high contrast text on primary];

/* Secondary - Supporting color */
--color-secondary: #[complementary or analogous to primary];
--color-secondary-content: #[high contrast text on secondary];

/* Accent - Highlights, CTAs, important actions */
--color-accent: #[vibrant, attention-grabbing];
--color-accent-content: #[high contrast text on accent];

/* Base - Background and surface colors */
--color-base-100: #[main background];
--color-base-200: #[cards, elevated surfaces];
--color-base-300: #[borders, dividers];
--color-base-content: #[primary text color];

/* Semantic */
--color-success: #[positive actions, confirmations];
--color-warning: #[caution states];
--color-error: #[errors, destructive actions];
--color-info: #[informational];
```

### Theme Mode
- [ ] Light mode only
- [ ] Dark mode only (recommended for crypto/gaming)
- [ ] Both (user toggle)

Default: [light/dark]

### Typography

**Font Pairing**:
- Headings: [font name] - [why it fits the vibe]
- Body: [font name] - [why it fits the vibe]

**Scale**:
- Hero text: text-4xl to text-6xl
- Section headers: text-2xl to text-3xl
- Body: text-base (16px minimum for mobile!)
- Small/labels: text-sm

### Border Radius Strategy

Based on app vibe:
- **Minimal/Serious**: `rounded-none` or `rounded-sm`
- **Clean/Professional**: `rounded-lg`
- **Friendly/Approachable**: `rounded-xl`
- **Playful/Fun**: `rounded-2xl` to `rounded-full`

Chosen: [value] because [reason]

### Shadow & Depth

- **Flat/Minimal**: No shadows, use borders
- **Subtle**: `shadow-sm` on cards
- **Elevated**: `shadow-md` to `shadow-lg` on interactive elements
- **Dramatic**: `shadow-xl` with colored shadows

Chosen: [approach]

### Spacing Philosophy

- **Dense**: Compact, data-rich (trading apps)
- **Balanced**: Standard spacing (most apps)
- **Spacious**: Lots of breathing room (premium feel)

Chosen: [approach]

---

## Layout Architecture

### Screen Structure

For a mobile-first Farcaster miniapp:

```
┌─────────────────────────┐
│  Header (optional)      │  <- Hide in miniapp context (isMiniApp)
├─────────────────────────┤
│                         │
│    Main Content Area    │  <- Primary interaction zone
│    (scrollable)         │
│                         │
├─────────────────────────┤
│  Footer Nav (mobile)    │  <- Home, Share, Theme, [App-specific]
└─────────────────────────┘
```

### Key Screens

List the essential screens (keep to 3-5 max):

1. **[Screen Name]**: [Purpose] - [Key components]
2. **[Screen Name]**: [Purpose] - [Key components]
3. **[Screen Name]**: [Purpose] - [Key components]

### Navigation Pattern

- [ ] Bottom tab bar (most common for mobile)
- [ ] Floating action button
- [ ] Swipe/gesture based
- [ ] Single page (no navigation needed)

---

## Component Styling Guide

### Buttons

```tsx
// Primary Action (main CTA)
<button className="btn btn-primary rounded-[radius] text-[size] px-6 py-3">
  
// Secondary Action  
<button className="btn btn-outline btn-primary rounded-[radius]">

// Destructive/Danger
<button className="btn btn-error rounded-[radius]">

// Ghost (subtle)
<button className="btn btn-ghost">
```

### Cards

```tsx
<div className="card bg-base-200 rounded-[radius] shadow-[level] p-4">
  {/* Card content */}
</div>
```

### Input Fields

```tsx
// Always text-base (16px) minimum to prevent iOS zoom!
<input className="input input-bordered rounded-[radius] text-base w-full" />
<textarea className="textarea textarea-bordered rounded-[radius] text-base w-full" />
```

### Loading States

- Skeleton loaders for content
- Spinner for actions
- Progress bar for multi-step

---

## Interaction Patterns

### Feedback & Haptics

For Farcaster miniapps, use haptic feedback:
- Light tap: button presses
- Medium: successful actions
- Heavy: errors, important alerts

```tsx
import { haptics } from '~~/components/MiniappProvider';
haptics.impactOccurred('light');
```

### Animations

Chosen approach:
- [ ] Minimal (reduce motion preference respected)
- [ ] Subtle (fade, slide transitions)
- [ ] Expressive (spring animations, microinteractions)

Key animations to implement:
1. [Animation]: [Where used]
2. [Animation]: [Where used]

### Empty States

Every list/feed needs an empty state:
- Friendly illustration or icon
- Clear message
- Action to resolve (if applicable)

### Error States

- Inline validation for forms
- Toast notifications for async errors
- Full-page error for critical failures

---

## Miniapp Frame Constraints

**CRITICAL**: Vini apps run inside a miniapp frame in Warpcast/Base App, NOT a standalone browser.

### Viewport Dimensions
- **Width**: ~375px (iPhone-sized, fixed)
- **Height**: Variable, but constrained (~600-700px visible)
- **Aspect**: Portrait only, no landscape support

### Safe Area Insets
Access via `context.client?.safeAreaInsets`:
```tsx
const { context } = useMiniapp();
const insets = context.client?.safeAreaInsets;
// { top: number, bottom: number, left: number, right: number }
```

Apply to layout:
```tsx
<div style={{ 
  paddingTop: insets?.top || 0,
  paddingBottom: insets?.bottom || 0 
}}>
```

### Frame Behavior
- No browser chrome (address bar, back button)
- Native navigation via SDK (`sdk.actions.close()`)
- Header is often hidden to maximize space (`isMiniApp` check)
- Scrolling is natural but avoid horizontal scroll

### Design Implications
- **NO** desktop layouts, sidebars, or wide content
- **NO** hover states as primary interaction (mobile = touch)
- **YES** full-width buttons and inputs
- **YES** generous tap targets (min 44px)
- **YES** bottom-heavy actions (thumb zone)

---

## Token Integration

**Assume every app will have an associated token deployed via Clanker/Vini.**

### Token Display Component Pattern

```tsx
// Token badge
<div className="flex items-center gap-2 bg-base-200 rounded-full px-3 py-1">
  <img src="/icon.png" className="w-5 h-5 rounded-full" />
  <span className="font-bold">${TOKEN_SYMBOL}</span>
  <span className="text-base-content/60">{price}</span>
</div>

// Token balance display
<div className="text-center py-4">
  <p className="text-sm text-base-content/60">Your Balance</p>
  <p className="text-3xl font-bold">{balance} ${TOKEN_SYMBOL}</p>
  <p className="text-sm text-base-content/60">${usdValue}</p>
</div>
```

### Token Utility Ideas

How will the token be used in this app?

- [ ] **Access**: Hold X tokens to unlock features
- [ ] **Rewards**: Earn tokens for actions (games, engagement)
- [ ] **Payments**: Spend tokens for in-app purchases
- [ ] **Governance**: Vote with tokens
- [ ] **Staking**: Lock tokens for benefits
- [ ] **Tipping**: Send tokens to other users

### Token Actions

```tsx
// View token on Base
const { openLink } = useMiniapp();
openLink(`https://basescan.org/token/${tokenAddress}`);

// Swap token
sdk.actions.swapToken({ token: tokenAddress });

// Send token
sdk.actions.sendToken({ token: tokenAddress, amount: "100" });
```

---

## Mobile-Specific Requirements

### Touch Targets
- Minimum 44x44px for all interactive elements
- Adequate spacing between touch targets (min 8px gap)

### Thumb Zone Optimization
```
┌─────────────────────────┐
│    Hard to reach        │ <- Avoid primary actions here
├─────────────────────────┤
│                         │
│    Easy to reach        │ <- Secondary content
│                         │
├─────────────────────────┤
│   ████ THUMB ZONE ████  │ <- Primary actions, navigation
└─────────────────────────┘
```

### Performance
- Lazy load images
- Virtualize long lists (>20 items)
- Debounce rapid inputs
- Skeleton loaders, not spinners

---

## Brand Voice in UI

### Microcopy Tone
Based on app vibe:
- **Playful**: "Woohoo! You did it!" / "Oops, try again!"
- **Professional**: "Success" / "An error occurred"
- **Friendly**: "Nice work!" / "Something went wrong"
- **Edgy**: "LFG!" / "Rekt"

### Button Labels
- Use action verbs: "Send", "Create", "Share"
- Be specific: "Mint NFT" not "Submit"
- Match the vibe: "Let's go!" vs "Continue"

---

## Implementation Checklist

Before building, verify:
- [ ] Color palette defined and implemented in globals.css
- [ ] Typography scale applied
- [ ] Border radius consistent
- [ ] Dark/light mode working
- [ ] Mobile touch targets adequate
- [ ] Empty states designed
- [ ] Loading states implemented
- [ ] Haptic feedback integrated

---

## Reference

This spec should be referenced throughout development. Update `packages/nextjs/styles/globals.css` with the CSS variables above before building components.
