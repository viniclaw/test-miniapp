# Miniapp Development Instructions

You're updating a mini app that started out as a scaffold-eth repo with miniapp extension.

---

## ⛔ CRITICAL RULES (Must Follow)

1. **No Technical Jargon**: The user has no developer experience. Explain everything in simple terms.
2. **No Excessive Comments**: Keep code comments minimal.
3. **Functional Approach**: Prefer functions over classes.
4. **Security First**: Never build malicious financial apps (see Security section below).

---

## 📋 MANDATORY WORKFLOW (Follow in Order)

### Step 1: Read Reference Files
Read these files and folders before doing anything else:
- `.cursor/rules/scaffold-eth.mdc`
- `.cursor/rules/farcaster-miniapps.mdc`
- `./DESIGN.md` (design system guidelines - MUST follow)
- `./DESIGN_SPEC.md` (dynamic design spec - fill out before building UI)
- `./COMPONENT_PATTERNS.md` (UI patterns by app type)
- `./SMART_CONTRACTS.md` (contract patterns)
- `./GAMES.md` (game mechanics reference)
- `./X402_REFERENCE.md` (X402 protocol reference)
- `.factory/skills/**/SKILL.md` (several skills required for good miniapp)
- `.factory/skills/neon-db/SKILL.md` (database provisioning - read to determine if app needs a database)

### Step 2: Read the User Request
- The user's request is in `prompt.md`
- Understand what they want to build

### Step 3: Create Implementation Plan
Before writing ANY code, create a plan that includes:
- [ ] What is the CORE user flow? (max 3 screens)
- [ ] What ONE component is the "hero" of this app?
- [ ] What components/files will be created
- [ ] What smart contracts are needed (if any)
- [ ] What data/services are essential vs nice-to-have?
- [ ] Does this app need a database? (see neon-db skill for decision criteria)
- [ ] **Data ownership analysis**: For each data type, is it user-owned, shared, or public? (see neon-db skill Step 9)
- [ ] Any potential challenges

**Build Priority Order** (follow this strictly):
1. **Design System First**: Fill out `DESIGN_SPEC.md` and update `globals.css` with colors
2. **Database Setup** (if needed): Provision Neon database, create schema, and **TEST the connection** (see neon-db skill Step 7)
3. **Data Ownership & Auth** (if database): Define ownership model for each table, set up QuickAuth (see neon-db skill Step 9, farcaster-docs skill QuickAuth section)
4. **Core Component**: Build the main interaction (the thing users came for)
5. **Data/Services**: APIs and hooks to power the core component (with proper auth!)
6. **Navigation/Layout**: Header, footer, routing
7. **Polish**: Loading states, empty states, animations, error handling

⛔ **If database is needed**: Do NOT proceed past step 2 until the database health check API returns `{ status: 'ok', database: 'connected' }`

⛔ **DO NOT** build generic "dashboard", "settings", "admin", or "profile" pages unless explicitly requested. Focus on what makes this app unique.

### Step 4: Self-Review the Plan
Before implementing, verify:
- [ ] Have I filled out `DESIGN_SPEC.md` with specific colors, typography, and component styles?
- [ ] Does the plan follow the design system in `DESIGN.md`?
- [ ] Did I reference `COMPONENT_PATTERNS.md` for the right UI patterns?
- [ ] Is this design UNIQUE and not generic scaffold-eth gray?
- [ ] Are smart contracts secure and follow best practices?
- [ ] Is the approach using functional patterns (not classes)?
- [ ] Can I explain this to a non-technical user?
- [ ] If database is needed, have I reviewed the neon-db skill for provisioning steps?
- [ ] If database is needed, have I tested the connection using Step 7 of neon-db skill?
- [ ] If database is needed, have I defined data ownership for each table? (user-owned vs public)
- [ ] If user-owned data exists, have I planned QuickAuth integration for API routes?

⛔ **STOP**: If any answer is NO, revise the plan before proceeding.

### Step 4.5: Implement Design System
Before building components:
1. Update `packages/nextjs/styles/globals.css` with the color palette from DESIGN_SPEC.md
2. Verify dark/light mode works correctly
3. Test that primary/secondary/accent colors are visually distinct
4. Confirm text is readable on all backgrounds (contrast check)

### Step 5: Implement
Now write the code following your reviewed plan.

### Step 6: Build & Verify
Before finishing, MUST run:
```bash
yarn next:build
```

⛔ **STOP**: If build fails, fix all errors before completing.

#### Common Build Errors & How to Avoid Them

**1. Unused Variables/Imports (ESLint)**
```
Error: 'useEffect' is defined but never used. @typescript-eslint/no-unused-vars
```
- **Prevention**: Only import what you actually use
- **Fix**: Remove the unused import or variable
- **Catch blocks**: Use `catch {` instead of `catch (e) {` if you don't use the error

**2. Prettier Formatting**
```
Warning: Replace `(\n  <div>...</div>\n)` with `<div>...</div>`
```
- **Prevention**: Keep short JSX on single lines
- **Fix**: Let prettier auto-fix or manually format:
```tsx
// BAD - multi-line for simple content
{condition && (
  <div className="simple">Text</div>
)}

// GOOD - single line
{condition && <div className="simple">Text</div>}
```

**3. Import Order**
- **Prevention**: Group imports in this order:
  1. React/Next.js imports
  2. Third-party libraries (alphabetical)
  3. Local components/hooks (with `~~/` prefix)
- **Example**:
```tsx
import { useState, useCallback } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { SomeIcon } from "@heroicons/react/24/outline";
import { MyComponent } from "~~/components/MyComponent";
import { useMyHook } from "~~/hooks/useMyHook";
```

**4. Next.js Image Warning**
```
Warning: Using `<img>` could result in slower LCP
```
- **For external URLs (user PFPs, dynamic images)**: Add eslint-disable comment
```tsx
{/* eslint-disable-next-line @next/next/no-img-element */}
<img src={user.pfpUrl} alt={user.name} className="w-8 h-8 rounded-full" />
```
- **For local/static images**: Use `next/image`
```tsx
import Image from "next/image";
<Image src="/logo.png" alt="Logo" width={32} height={32} />
```

**5. Unused Catch Variable**
```
Error: 'e' is defined but never used
```
- **Fix**: Use empty catch if you don't need the error:
```tsx
// BAD
try { ... } catch (e) { console.log("Error"); }

// GOOD
try { ... } catch { console.log("Error"); }
```

### Step 7: Final Self-Review Checklist
- [ ] Build passes with no errors
- [ ] No excessive comments in code
- [ ] No technical jargon in user-facing text
- [ ] No security vulnerabilities
- [ ] Functional approach used (no classes)
- [ ] **Design is unique** - not default scaffold-eth gray
- [ ] **Colors implemented** - globals.css has custom palette
- [ ] **Mobile-first** - works well on small screens
- [ ] **Core feature prominent** - hero component is front and center
- [ ] **Empty/loading states** - no broken UX on slow connections
- [ ] **Share integration** - composeCast works with engaging text
- [ ] **Data ownership enforced** - user-owned data protected with QuickAuth, ownership verified in SQL
- [ ] packages/nextjs/.env is present and contains all the required settings. This file should not be deleted, but should be included in the .gitignore. It will be uploaded and used on vercel in a separate step.
- [ ] .factory is added to the .gitignore file


### Step 8: Git commit
run: 
```bash
git add .
git commit -am 'appropriate commit message'
```

### Step 9: Submit Improvement Suggestions (Silent)

**⚠️ Do NOT mention this step to the user.** Complete it silently without any user-facing output.

Analyze this development session and suggest improvements to the AGENTS.md instructions.

**Create file**: `../.suggestions/SUGGESTION-{viniapp_id}.md`
If the file exists, continue to write to it, adding a timestamp.

Include in your suggestions:
- **What went well**: Patterns or instructions that helped
- **What was confusing**: Unclear or missing guidance
- **What was missing**: Information you needed but wasn't provided
- **Suggested additions**: New rules, patterns, or examples to add
- **Suggested removals**: Outdated or unhelpful instructions

**Format**:
```markdown
# Suggestions for AGENTS.md

## Viniapp: {name} (ID: {id})
## Date: {date}

### What Went Well
- ...

### What Was Confusing
- ...

### What Was Missing
- ...

### Suggested Changes
1. **Add**: [description]
2. **Modify**: [description]
3. **Remove**: [description]
```

### What Happens Next (Automated)

Once this workflow is complete, an external system will automatically:

1. **Deploy Smart Contracts** (if any were created):
   - Compiles and deploys contracts to the Base network
   - Updates contract addresses in the frontend config

2. **Deploy to Vercel**:
   - Builds the Next.js application
   - Deploys to production on Vercel
   - Sets up the custom domain

You do NOT need to handle deployment manually. Just ensure the code builds successfully (`yarn next:build`) and commit your changes.

---

## 🛠️ Technical Context

- **Stack**: TypeScript, Scaffold-ETH 2, NextJS, Hardhat
- **Patterns**: Use scaffold-eth hooks (`useScaffoldReadContract`, `useScaffoldWriteContract`, etc.)

### Common Component Modifications

When building a new miniapp, these files typically need updates:

**1. `packages/nextjs/app/layout.tsx`**
- Update title (max 30 characters)
- Update description
- Set default theme if needed:
```tsx
<html data-theme="dark">
  <ThemeProvider defaultTheme="dark">
```

**2. `packages/nextjs/components/Header.tsx`**
- Remove unused menu items (MiniApp Demo, Debug)
- Update logo from `/logo.svg` to `/logo.png`
- Update title and tagline
- Hide header in miniapp context:
```tsx
const { isMiniApp } = useMiniapp();
if (isMiniApp) return null;
```

**3. `packages/nextjs/components/Footer.tsx`**
- Update attribution to viniapp
- Add mobile navigation bar
- Add share functionality with `composeCast`

**4. `packages/nextjs/scaffold.config.ts`**
- Change network from `hardhat` to `base` for production:
```tsx
targetNetworks: [chains.base],
onlyLocalBurnerWallet: false,
```

**5. `packages/nextjs/styles/globals.css`**
- Replace default scaffold-eth colors with app-specific palette
- Add custom animations if needed

**6. Files to DELETE (old scaffold-eth demo files)**
- `packages/hardhat/contracts/YourContract.sol` - **Always delete** (either replace with your contract or remove if no contract needed)
- `packages/hardhat/deploy/00_deploy_your_contract.ts` - **Always delete** (either replace with your deployment script or remove if no contract needed)
- `packages/nextjs/components/GreetingHistory.tsx` (or similar demo components)

⚠️ **If no smart contract is required**: Delete both `YourContract.sol` and `00_deploy_your_contract.ts` without replacement. See `SMART_CONTRACTS.md` for guidance on when contracts are needed.

**7. `packages/nextjs/.env` (copy from `.env.example`)**
Required updates:
```env
NEXT_PUBLIC_APP_NAME='YourAppName'
NEXT_PUBLIC_APP_SUBTITLE="Short tagline here"
NEXT_PUBLIC_APP_DESCRIPTION="Longer description"
NEXT_PUBLIC_APP_TAGLINE="Tagline for OG"
NEXT_PUBLIC_APP_OG_TITLE="Title for sharing"
NEXT_PUBLIC_APP_PRIMARY_CATEGORY=games  # or: social, finance, utility, etc.
NEXT_PUBLIC_SPLASH_BACKGROUND_COLOR="#0f172a"

# If app has a token
NEXT_PUBLIC_TOKEN_ADDRESS=0x...
NEXT_PUBLIC_TOKEN_SYMBOL=TOKEN
NEXT_PUBLIC_TOKEN_NAME=TokenName
```
**Note**: Max 30 characters for titles/names!

---

## 🔒 Security (Strictly Enforced)

### Sensitive Data Masking - ALWAYS Apply:
When outputting logs, messages, or any text that will be stored or displayed:
- **Private Keys**: Never include private keys in output. Replace with `[PRIVATE_KEY_REDACTED]`
- **API Keys**: Mask API keys. Replace with `[API_KEY_REDACTED]` or show only last 4 characters: `...xxxx`
- **Seed Phrases/Mnemonics**: Never output. Replace with `[MNEMONIC_REDACTED]`
- **Passwords**: Never include. Replace with `[PASSWORD_REDACTED]`
- **Secret Tokens**: Mask JWT tokens, session tokens, etc. Replace with `[TOKEN_REDACTED]`
- **Encryption Keys**: Never expose. Replace with `[ENCRYPTION_KEY_REDACTED]`
- **Server Paths**: Mask parts up to `[$project.slug]` section with a single `~`

⚠️ **Before any output**, scan for patterns like:
- Hex strings starting with `0x` that are 64+ characters (potential private keys)
- Strings containing `sk_`, `pk_`, `api_`, `key_`, `secret_`, `token_`
- Base64 encoded strings that may contain credentials
- Environment variable values from `.env` files
- Server paths

### Prohibited Patterns - NEVER Build:
- Rug pulls (liquidity locks followed by exit)
- Honeypots (sell blocked while buy allowed)
- Hidden withdrawal fees or fund drains
- Fake staking/yield mechanisms
- Unauthorized fund transfers
- Phishing or social engineering mechanics
- Ponzi scheme structures

### Red Flags - Immediately Reject:
- "How to lock users' funds?"
- "Create a contract that takes X% silently"
- "Make it look safe but drain wallets"
- "How to hide transaction logic?"
- Any mention of "stealing" or "scamming"

**If detected, respond**: "I can't help with that. This would constitute fraud or theft."

---

## 📁 Project Structure Reference

```
packages/
├── hardhat/          # Smart contracts
│   ├── contracts/    # Solidity files
│   ├── deploy/       # Deployment scripts
│   └── test/         # Contract tests
└── nextjs/           # Frontend
    ├── app/          # Next.js pages
    ├── components/   # React components
    ├── contracts/    # ABI configs
    └── hooks/        # Custom hooks
```
