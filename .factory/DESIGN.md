These rules MUST be implemented

# UI/UX Design Guidelines

> **IMPORTANT**: Before building any UI, fill out `DESIGN_SPEC.md` with the specific design choices for THIS app. Reference `COMPONENT_PATTERNS.md` for UI patterns based on app type.

## Design Philosophy

Every Vini app should feel **unique and intentional**, not like a generic scaffold-eth template. The design should:
- Reflect the app's purpose and personality
- Use colors extracted from the logo + user preferences
- Feel native to Farcaster/Base ecosystem
- Prioritize the ONE thing users came to do
- **Integrate the user's Farcaster identity** (PFP, username) naturally
- **Feature the app's token** prominently where relevant

## Miniapp Frame Reality

**CRITICAL**: Vini apps run inside a miniapp frame in Warpcast/Base App:
- **Viewport**: ~375px wide, ~600-700px tall (iPhone-sized)
- **No browser chrome**: No address bar, no tabs, no back button
- **Portrait only**: Never design for landscape
- **Touch-first**: No hover states, generous tap targets (44px min)

### What This Means for Design
```
❌ DON'T                          ✅ DO
─────────────────────────────────────────────
Wide layouts                      Full-width, stacked
Sidebars                          Bottom navigation
Hover effects                     Tap/press states  
Tiny buttons                      Large touch targets
Desktop-first                     Mobile-only mindset
```

## User & Token Integration

### Every App Has Access To:
```tsx
const { context } = useMiniapp();
const user = context.user;  // { fid, username, displayName, pfpUrl }
```

### Work In The User Naturally:
- Show their PFP in headers, results, leaderboards
- Use @username in share text
- Personalize: "Welcome back, {displayName}!"

### Assume A Token Exists:
- Display token balance where relevant
- Show token rewards for actions
- Include swap/send buttons for token utility
- Use token logo alongside app branding

## Mobile-First Priority

- For all design/UI decisions prioritize mobile use over desktop!
- For mobile version, implement a floating footer navigation menu with the following items:
  - Home button
  - Share button
  - Dark mode toggle
  - Any other app-specific navigation items
  - **Token link** (only if project has a Clanker token configured):
    - Link URL: `https://clanker.world/clanker/{TOKEN_ADDRESS}` (replace `{TOKEN_ADDRESS}` with the actual token contract address)
    - On click: trigger the Farcaster SDK `viewToken` action (see: https://miniapps.farcaster.xyz/docs/sdk/actions/view-token#viewtoken)
- Make all pages with bottom margin so the content is not covered by the floating footer navigation.
- Touch targets minimum 44x44px
- Input fields must have minimum 16px font-size (text-base) to prevent iOS Safari auto-zoom on focus

## Color Scheme

### Step 1: Extract from Logo
If user provided a logo, extract:
- Primary color (dominant color)
- Secondary color (supporting color)
- Accent color (highlight/CTA color)

### Step 2: Generate Palette
Plan a COMPLETE color scheme and implement it in `packages/nextjs/styles/globals.css`:

```css
/* Example - REPLACE with actual extracted/chosen colors */
:root {
  --color-primary: #your-primary;
  --color-primary-content: #contrasting-text;
  --color-secondary: #your-secondary;
  --color-secondary-content: #contrasting-text;
  --color-accent: #your-accent;
  --color-accent-content: #contrasting-text;
  --color-base-100: #background;
  --color-base-200: #surface;
  --color-base-300: #border;
  --color-base-content: #text;
}
```

### Step 3: Verify Contrast
- Make sure that the texts are visible and readable
- Especially look at pairings like `--color-primary` and `--color-primary-content` (`--anything` and `--anything-content`) as they should be highly contrasted to keep things readable
- Test in both light AND dark mode if supporting both

## Making Designs Truly Unique

### DON'T Default to Generic

```css
/* ❌ NEVER use these scaffold-eth defaults */
--color-primary: #3b82f6;     /* Generic blue */
--color-base-100: #ffffff;     /* Plain white */
--color-base-content: #1f2937; /* Generic gray */
```

### DO Extract From Logo & User Input

If user provided a logo:
1. **Extract dominant color** → primary
2. **Extract secondary color** → secondary  
3. **Find complementary** → accent
4. **Derive neutrals** → base colors that complement primary

If user described vibe (e.g., "dark and edgy"):
- Dark mode default
- High contrast colors
- Sharp corners (rounded-sm or rounded-none)

If user mentioned brand inspiration (e.g., "like Discord"):
- Study that brand's color palette
- Adapt similar energy, not copy exactly

### Uniqueness Checklist

Before implementing, verify:
- [ ] Primary color is NOT #3b82f6 (default blue)
- [ ] Colors reflect the logo or user's stated preferences
- [ ] Design vibe matches user's answers (playful/serious/etc.)
- [ ] App would be visually recognizable from other Vini apps
- [ ] Token branding is incorporated where appropriate
- [ ] User's identity (PFP) appears somewhere natural

## daisyUI

- daisyUI is included in the current setup
- Analyze it and make changes required for the miniapp we are building

## Component Modifications

### Footer (`packages/nextjs/components/Footer.tsx`)

- Show only "Made with CyberLove by @viniapp"
- If we have owned_by_fid field set for the viniapp - get the {username} using https://client.farcaster.xyz/v2/user-by-fid?fid={fid} during vibecoding and use "Made with CyberLove by @{username} & @viniapp"
- Link @viniapp to farcaster profile https://farcaster.xyz/viniapp
- Link @username to farcaster profile https://farcaster.xyz/{username}
- Use `<a href>` and for onclick use `openProfile(1550157)` for the viniapp profiel from MiniappProvider so it works nicely in miniapp environment. Use same for the {username}.
- Replace the ETH price element with a share button
- Share button should run `composeCast` function from MiniappProvider with engaging text and embed with the url of the miniapp (use `process.env.NEXT_PUBLIC_URL`) or specific page within the miniapp if required, Share text last line should be: "created with @viniapp"

### Header (`packages/nextjs/components/Header.tsx`)

- Remove "MiniApp Demo" and "Debug" from the menu (the /debug page should stay functional, just removed from the menu)
- Replace `/logo.svg` with `/icon.png`
- Update title and slogan (replace the default Scaffold-ETH text)
- For small screens remove the header menu and replace it with a fixed footer menu bar. Include Share, Home, Dark Mode switcher (without slider indicator) and any other buttons required. This menu will replace the fixed share button and switch theme button.
- If we are in Farcaster or Base (isMiniApp is true) - hide the header so that we have more space.

### Layout (`layout.tsx`)

- Update title and description
- Title length should be max 30 characters!

### Environment Setup

- Copy `packages/nextjs/.env.example` to `packages/nextjs/.env` and make required changes
- `NEXT_PUBLIC_APP_OG_TITLE`, `NEXT_PUBLIC_APP_TAGLINE`, and `NEXT_PUBLIC_APP_NAME` max length is 30 characters

### OpenGraph Image (`opengraph-image.tsx`)

- Analyze and make a new version to show info that can be shared from the new miniapp
- Follow the https://vercel.com/docs/og-image-generation docs
- Image size should be 1200 x 800
- MUST Use `packages/nextjs/public/cover.png` as default image if it is available and if no data is available

## Styling Rules

- When using textarea always add `rounded-xl`, `rounded-lg`, `rounded-sm`, or `rounded-none` class depending on design
- When using input or textarea always set font size to be at least 16px (text-base) to avoid zooming in on tap on iphone

## Other
- If user submits high scores or game results, make sure the scores are verified by server component of the miniapp. In order to do that you should create a private key which will be stored in nextjs/.env and provide the public key to the smart contract so that it can check the signature. This is required to make sure users can not adjust the scores manually. Make sure user can not adjust scores and get a valid signature from the server component.

