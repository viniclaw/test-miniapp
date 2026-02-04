---
title: Server-Side Payment
description: Implementing x402 payments from server (ask user first)
---

# Server-Side Payment

**Only use this approach if the user explicitly requests it.** Server-side payment means your server pays for API calls on behalf of users.

## When to Use

- Backend services without user interaction
- Bots and automated systems
- When subsidizing costs for users
- Internal tools and scripts
- When you need to control/limit spending

## ⚠️ Important Considerations

- **Private key management** - You must securely store and manage a wallet private key
- **Fund custody** - You are responsible for funds in the server wallet
- **Cost control** - Implement rate limiting to prevent runaway costs
- **Security** - Never expose private keys in client-side code

## Installation

```bash
npm install @x402/fetch @x402/evm viem
# or
yarn add @x402/fetch @x402/evm viem
```

## Basic Server Implementation

```typescript
import { x402Client, wrapFetchWithPayment } from "@x402/fetch"
import { registerExactEvmScheme } from "@x402/evm/exact/client"
import { privateKeyToAccount } from "viem/accounts"

// Setup signer from private key (keep in env vars!)
const signer = privateKeyToAccount(process.env.PRIVATE_KEY as `0x${string}`)

// Create x402 client and register EVM payment scheme
const client = new x402Client()
registerExactEvmScheme(client, { signer })

// Wrap fetch with payment capability
const fetchWithPayment = wrapFetchWithPayment(fetch, client)

async function getHoroscope(zodiacSign: string, focusArea?: string) {
  const response = await fetchWithPayment("https://gg402.vercel.app/horoscope", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      zodiac_sign: zodiacSign,
      focus_area: focusArea
    })
  })

  return response.json()
}
```

## Next.js API Route Example

```typescript
// app/api/horoscope/route.ts
import { x402Client, wrapFetchWithPayment } from "@x402/fetch"
import { registerExactEvmScheme } from "@x402/evm/exact/client"
import { privateKeyToAccount } from "viem/accounts"
import { NextResponse } from 'next/server'

// Initialize once at module level
const signer = privateKeyToAccount(process.env.PRIVATE_KEY as `0x${string}`)
const client = new x402Client()
registerExactEvmScheme(client, { signer })
const fetchWithPayment = wrapFetchWithPayment(fetch, client)

export async function POST(request: Request) {
  const { zodiac_sign, focus_area } = await request.json()

  try {
    const response = await fetchWithPayment("https://gg402.vercel.app/horoscope", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ zodiac_sign, focus_area })
    })

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: 'Payment or request failed' },
      { status: 500 }
    )
  }
}
```

## Express.js Example

```typescript
import express from 'express'
import { x402Client, wrapFetchWithPayment } from "@x402/fetch"
import { registerExactEvmScheme } from "@x402/evm/exact/client"
import { privateKeyToAccount } from "viem/accounts"

const app = express()
app.use(express.json())

// Initialize x402 client
const signer = privateKeyToAccount(process.env.PRIVATE_KEY as `0x${string}`)
const client = new x402Client()
registerExactEvmScheme(client, { signer })
const fetchWithPayment = wrapFetchWithPayment(fetch, client)

app.post('/api/horoscope', async (req, res) => {
  const { zodiac_sign, focus_area } = req.body

  try {
    const response = await fetchWithPayment("https://gg402.vercel.app/horoscope", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ zodiac_sign, focus_area })
    })

    const data = await response.json()
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: 'Request failed' })
  }
})
```

## Cost Control & Rate Limiting

```typescript
import { createX402Fetch } from '@x402/fetch'
import { rateLimit } from 'express-rate-limit'

// Track spending
let dailySpend = 0
const DAILY_LIMIT = 10 // $10/day

const x402Fetch = createX402Fetch({
  privateKey: process.env.X402_PRIVATE_KEY!,
  network: 'base',
  onPayment: (payment) => {
    dailySpend += payment.amount
    console.log(`Paid: $${payment.amount}, Daily total: $${dailySpend}`)
    
    if (dailySpend > DAILY_LIMIT) {
      throw new Error('Daily spending limit reached')
    }
  }
})

// Rate limit per user
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // 10 requests per minute per IP
  message: 'Too many requests'
})

app.use('/api/', limiter)
```

## Environment Variables

```bash
# .env.local (never commit this!)
PRIVATE_KEY=0x...your_private_key_here
```

## Security Best Practices

1. **Never hardcode private keys** - Always use environment variables
2. **Use separate wallets** - Don't use your main wallet for server payments
3. **Set spending limits** - Implement daily/monthly caps
4. **Monitor transactions** - Log all payments for auditing
5. **Use testnet first** - Test with `base-sepolia` before mainnet
6. **Rotate keys periodically** - Change keys if compromised
