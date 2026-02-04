# Component Patterns by App Type

Reference this document to choose the right UI patterns based on what type of app you're building. Don't reinvent the wheel—use proven patterns that users already understand.

> **REMEMBER**: Every Vini app runs in a miniapp frame (~375px wide), has access to the user's Farcaster identity (PFP, username, fid), and typically has an associated $TOKEN.

---

## Universal Patterns (Use in ALL apps)

### User Identity Integration

```tsx
import { useMiniapp } from '~~/components/MiniappProvider';

const { context } = useMiniapp();
const user = context.user;
// user.fid, user.username, user.displayName, user.pfpUrl
```

**Compact User Badge** (use in headers, lists):
```tsx
<div className="flex items-center gap-2">
  <img src={user?.pfpUrl} className="w-8 h-8 rounded-full" />
  <span className="font-medium text-sm">@{user?.username}</span>
</div>
```

**Hero User Card** (use for profiles, results):
```tsx
<div className="flex flex-col items-center py-6 bg-base-200 rounded-2xl">
  <img src={user?.pfpUrl} className="w-16 h-16 rounded-full ring-4 ring-primary shadow-lg" />
  <h2 className="text-lg font-bold mt-2">{user?.displayName}</h2>
  <p className="text-sm text-base-content/60">@{user?.username}</p>
</div>
```

### Token Display

**Token Badge** (use in headers, stats):
```tsx
<div className="flex items-center gap-1.5 bg-base-200 rounded-full px-3 py-1">
  <img src="/logo.png" className="w-4 h-4 rounded-full" />
  <span className="font-bold text-sm">$TOKEN</span>
</div>
```

**Balance Display** (use for user's holdings):
```tsx
<div className="text-center p-4 bg-base-200 rounded-xl">
  <p className="text-xs text-base-content/60 uppercase tracking-wide">Your Balance</p>
  <p className="text-2xl font-bold mt-1">{balance} $TOKEN</p>
</div>
```

### Miniapp-Optimized Layout Shell

```tsx
<div className="flex flex-col h-screen bg-base-100">
  {/* Optional header - hide when isMiniApp for more space */}
  {!isMiniApp && <Header />}
  
  {/* Main content - scrollable */}
  <main className="flex-1 overflow-y-auto px-4 py-4">
    {children}
  </main>
  
  {/* Fixed bottom actions - in thumb zone */}
  <div className="sticky bottom-0 p-4 bg-base-100 border-t border-base-300">
    <button className="btn btn-primary w-full">Primary Action</button>
  </div>
</div>
```

---

## 🎮 Game & Entertainment Apps

**Characteristics**: Immersive, full-screen, reward-focused

### Layout Pattern (Miniapp Optimized)
```
┌─────────────────────────┐  <- No header in miniapp
│ 👤 PFP | Score | $TOKEN │  <- Compact status bar
├─────────────────────────┤
│                         │
│      Game Canvas        │  <- Maximize this area
│    (main interaction)   │
│                         │
├─────────────────────────┤
│   Controls / Actions    │  <- Touch-friendly, thumb zone
└─────────────────────────┘
```

### Key Components
- **GameCanvas**: Full-screen or near-full interaction area
- **ScoreDisplay**: Prominent, always visible, include token rewards
- **UserStatusBar**: User PFP + score + token balance (compact)
- **ResultsModal**: Share-optimized end screen with PFP
- **Leaderboard**: Show other Farcaster users (PFPs, usernames)

### User & Token Integration

```tsx
// Game status bar with user
<div className="flex items-center justify-between px-3 py-2 bg-base-200">
  <div className="flex items-center gap-2">
    <img src={user?.pfpUrl} className="w-6 h-6 rounded-full" />
    <span className="text-sm font-medium">{score} pts</span>
  </div>
  <div className="flex items-center gap-1">
    <img src="/logo.png" className="w-4 h-4" />
    <span className="text-sm font-bold">{tokenBalance}</span>
  </div>
</div>

// Results screen with token reward
<div className="flex flex-col items-center py-8">
  <img src={user?.pfpUrl} className="w-20 h-20 rounded-full ring-4 ring-primary" />
  <h2 className="text-3xl font-bold mt-4">{score} points!</h2>
  <div className="flex items-center gap-2 mt-2 text-success">
    <span>+{tokenReward}</span>
    <img src="/logo.png" className="w-5 h-5" />
  </div>
</div>
```

### Share Integration
```tsx
// End game share with score + token
composeCast({
  text: `I scored ${score} on ${appName}! 🎮\nEarned ${tokenReward} $TOKEN\n\nCan you beat me?`,
  embeds: [`${process.env.NEXT_PUBLIC_URL}?ref=${user?.fid}`]
});
```

---

## 📊 Trading & Finance Apps

**Characteristics**: Data-dense, real-time, trust-focused

### Layout Pattern (Miniapp Optimized)
```
┌─────────────────────────┐
│ $TOKEN | Price | 24h %  │  <- Token-focused header
├─────────────────────────┤
│    Chart / Data View    │  <- Keep compact for mobile
├─────────────────────────┤
│  Your Balance: XXX      │  <- User's holdings prominent
├─────────────────────────┤
│  [Swap]  [Send]  [View] │  <- Full-width action buttons
└─────────────────────────┘
```

### Key Components
- **TokenHeader**: Token logo + price + 24h change
- **MiniChart**: Sparkline (keep simple for mobile)
- **UserBalance**: User's token holdings (prominent)
- **ActionButtons**: Swap, Send, View on chain
- **TransactionStatus**: Pending → Success flow

### User & Token Integration

```tsx
// Token-focused header
<div className="flex items-center justify-between p-4 bg-base-200">
  <div className="flex items-center gap-3">
    <img src="/logo.png" className="w-10 h-10 rounded-full" />
    <div>
      <p className="font-bold">$TOKEN</p>
      <p className="text-2xl font-bold">${price}</p>
    </div>
  </div>
  <div className={`text-lg font-bold ${change >= 0 ? 'text-success' : 'text-error'}`}>
    {change >= 0 ? '+' : ''}{change}%
  </div>
</div>

// User's balance card
<div className="p-4 bg-base-200 rounded-xl mt-4">
  <div className="flex items-center gap-2 mb-2">
    <img src={user?.pfpUrl} className="w-6 h-6 rounded-full" />
    <span className="text-sm text-base-content/60">Your Balance</span>
  </div>
  <p className="text-3xl font-bold">{balance} $TOKEN</p>
  <p className="text-sm text-base-content/60">${usdValue}</p>
</div>

// Action buttons (full width, thumb zone)
<div className="grid grid-cols-3 gap-2 p-4">
  <button className="btn btn-primary" onClick={() => sdk.actions.swapToken({token})}>
    Swap
  </button>
  <button className="btn btn-outline" onClick={() => sdk.actions.sendToken({token})}>
    Send
  </button>
  <button className="btn btn-ghost" onClick={() => openLink(basescanUrl)}>
    View
  </button>
</div>
```

### UX Patterns
- Real-time updates (SWR with 5s refresh)
- Haptic feedback on transaction success/failure
- Transaction history accessible via scroll
- Pull-to-refresh for manual update

---

## 👥 Social & Community Apps

**Characteristics**: People-focused, content-driven, shareable

### Layout Pattern (Miniapp Optimized)
```
┌─────────────────────────┐
│ 👤 Your Profile | $TOKEN│  <- Current user context
├─────────────────────────┤
│                         │
│       Feed / List       │  <- Other users' content
│   (PFPs, usernames)     │
│                         │
├─────────────────────────┤
│  [Compose / Action]     │  <- Full-width CTA
└─────────────────────────┘
```

### Key Components
- **CurrentUserHeader**: Your PFP, username, token balance
- **FeedItem**: Other users' content with their PFPs
- **UserCard**: Farcaster user display (clickable to open profile)
- **TipButton**: Send tokens to other users
- **Leaderboard**: Ranked list with PFPs

### User & Token Integration

```tsx
// Current user header
<div className="flex items-center justify-between p-4 border-b border-base-300">
  <div className="flex items-center gap-3">
    <img src={user?.pfpUrl} className="w-10 h-10 rounded-full" />
    <div>
      <p className="font-bold">{user?.displayName}</p>
      <p className="text-sm text-base-content/60">@{user?.username}</p>
    </div>
  </div>
  <div className="flex items-center gap-1 bg-base-200 rounded-full px-3 py-1">
    <img src="/logo.png" className="w-4 h-4" />
    <span className="font-bold text-sm">{balance}</span>
  </div>
</div>

// Feed item from another user (clickable)
<div 
  className="flex gap-3 p-4 border-b border-base-200 active:bg-base-200"
  onClick={() => openProfile({ fid: item.author.fid })}
>
  <img src={item.author.pfpUrl} className="w-10 h-10 rounded-full flex-shrink-0" />
  <div className="flex-1 min-w-0">
    <div className="flex items-center gap-2">
      <span className="font-bold truncate">{item.author.displayName}</span>
      <span className="text-base-content/60 text-sm">@{item.author.username}</span>
    </div>
    <p className="mt-1">{item.content}</p>
    {/* Tip button */}
    <button 
      className="btn btn-ghost btn-xs mt-2"
      onClick={(e) => { e.stopPropagation(); sendTip(item.author.fid); }}
    >
      💜 Tip $TOKEN
    </button>
  </div>
</div>

// Leaderboard entry
<div className="flex items-center gap-3 p-3">
  <span className="w-6 text-center font-bold text-base-content/60">{rank}</span>
  <img src={entry.pfpUrl} className="w-8 h-8 rounded-full" />
  <span className="flex-1 font-medium truncate">@{entry.username}</span>
  <span className="font-bold">{entry.score}</span>
</div>
```

### Farcaster Integration
```tsx
const { openProfile, composeCast } = useMiniapp();

// View any user's profile
openProfile({ fid: otherUser.fid });

// Share with embedded user mention
composeCast({ 
  text: `Just tipped @${otherUser.username} on ${appName}! 💜`,
  embeds: [appUrl] 
});
```

---

## 🛠 Utility & Tool Apps

**Characteristics**: Task-focused, efficient, minimal UI

### Layout Pattern
```
┌─────────────────────────┐
│     Title / Context     │
├─────────────────────────┤
│                         │
│    Input / Form Area    │
│                         │
├─────────────────────────┤
│    Output / Results     │
├─────────────────────────┤
│     Primary Action      │
└─────────────────────────┘
```

### Key Components
- **InputForm**: Clean, focused input
- **OutputDisplay**: Clear results presentation
- **HistoryList**: Previous uses (optional)
- **SettingsPanel**: Configuration (minimal)

### UX Patterns
- Single-purpose screens
- Immediate feedback on input
- Copy-to-clipboard for outputs
- Remember last used settings
- Keyboard-friendly (when applicable)

### Example: Calculator/Converter
```tsx
<div className="flex flex-col h-full">
  <div className="flex-1 p-4">
    <Input value={input} onChange={setInput} />
    <div className="text-3xl font-bold mt-4">{result}</div>
  </div>
  <button className="btn btn-primary m-4" onClick={calculate}>
    Calculate
  </button>
</div>
```

---

## 🎨 Creative & Content Apps

**Characteristics**: Visual, expressive, shareable outputs

### Layout Pattern
```
┌─────────────────────────┐
│      Tool Bar           │
├─────────────────────────┤
│                         │
│     Canvas / Preview    │
│                         │
├─────────────────────────┤
│   Options / Controls    │
├─────────────────────────┤
│   Save / Share          │
└─────────────────────────┘
```

### Key Components
- **Canvas**: Main creation area
- **ToolPalette**: Creation tools
- **PreviewPane**: See output
- **ExportOptions**: Save/share formats
- **Gallery**: Previous creations

### UX Patterns
- Undo/redo support
- Auto-save drafts
- Export in multiple formats
- Social sharing built-in
- Templates for quick start

---

## 🏆 Achievement & Collection Apps

**Characteristics**: Progress-driven, collectible, status-focused

### Layout Pattern
```
┌─────────────────────────┐
│   Profile / Stats       │
├─────────────────────────┤
│                         │
│   Collection Grid       │
│   (items / badges)      │
│                         │
├─────────────────────────┤
│   Progress / Next Goal  │
└─────────────────────────┘
```

### Key Components
- **CollectionGrid**: Visual grid of items
- **ItemCard**: Individual collectible
- **ProgressBar**: Completion status
- **AchievementBadge**: Unlocked rewards
- **LeaderboardPosition**: Ranking

### UX Patterns
- Visual completion indicators
- Celebration animations on unlock
- Rarity indicators
- Share achievements
- Compare with friends

---

## Common Patterns Across All Types

### Empty States
Every list needs one:
```tsx
<div className="flex flex-col items-center justify-center py-12 text-center">
  <div className="text-4xl mb-4">🫙</div>
  <p className="text-lg font-medium">Nothing here yet</p>
  <p className="text-sm text-base-content/60 mt-1">
    {actionHint}
  </p>
  <button className="btn btn-primary mt-4">{ctaText}</button>
</div>
```

### Loading States
```tsx
// Skeleton for content
<div className="animate-pulse">
  <div className="h-4 bg-base-300 rounded w-3/4 mb-2" />
  <div className="h-4 bg-base-300 rounded w-1/2" />
</div>

// Spinner for actions
<span className="loading loading-spinner loading-md" />
```

### Error States
```tsx
<div className="alert alert-error">
  <svg>...</svg>
  <span>{errorMessage}</span>
  <button className="btn btn-ghost btn-sm" onClick={retry}>
    Retry
  </button>
</div>
```

### Success States
```tsx
<div className="flex flex-col items-center py-8">
  <div className="text-5xl mb-4">✓</div>
  <p className="text-xl font-bold">Success!</p>
  <p className="text-base-content/60">{details}</p>
</div>
```

---

## Pattern Selection Guide

| If the app... | Use pattern... |
|---------------|----------------|
| Has a score or competition | Game & Entertainment |
| Involves money/tokens/trading | Trading & Finance |
| Shows people or content feeds | Social & Community |
| Does one specific task | Utility & Tool |
| Creates visual output | Creative & Content |
| Tracks progress or collections | Achievement & Collection |

Mix patterns when needed—a game might have social features, a trading app might have achievements.
