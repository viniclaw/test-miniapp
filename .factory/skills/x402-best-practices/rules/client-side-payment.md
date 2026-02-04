---
title: Client-Side Payment
description: Implementing x402 payments with client-side wallet (RECOMMENDED DEFAULT)
---

# Client-Side Payment (Recommended Default)

**This is the default approach for x402 payments.** The user's wallet pays directly for API calls.

## When to Use

- User-facing web applications
- Apps where users should pay for their own usage
- When you don't want to custody funds
- Better privacy and decentralization

## Installation

```bash
npm install @x402/fetch @x402/evm viem wagmi
# or
yarn add @x402/fetch @x402/evm viem wagmi
```

## React Integration with wagmi

### Basic Setup

```tsx
import { WagmiConfig, createConfig } from 'wagmi'
import { base } from 'wagmi/chains'
import { x402Client, wrapFetchWithPayment } from "@x402/fetch"
import { registerExactEvmScheme } from "@x402/evm/exact/client"

// Create wagmi config for wallet connection
const config = createConfig({
  chains: [base],
  // ... your wagmi config
})

function App() {
  return (
    <WagmiConfig config={config}>
      <MyComponent />
    </WagmiConfig>
  )
}
```

### Making Paid API Calls with Wallet

```tsx
import { useAccount, useWalletClient } from 'wagmi'
import { x402Client, wrapFetchWithPayment } from "@x402/fetch"
import { registerExactEvmScheme } from "@x402/evm/exact/client"
import { useState } from 'react'

function HoroscopeComponent() {
  const { address, isConnected } = useAccount()
  const { data: walletClient } = useWalletClient()
  const [horoscope, setHoroscope] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const getHoroscope = async () => {
    if (!walletClient) return
    
    setLoading(true)
    try {
      // Setup x402 client with wallet signer
      const client = new x402Client()
      registerExactEvmScheme(client, { signer: walletClient })
      const fetchWithPayment = wrapFetchWithPayment(fetch, client)

      const response = await fetchWithPayment('https://gg402.vercel.app/horoscope', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          zodiac_sign: 'Leo',
          focus_area: 'love' 
        })
      })
      
      const data = await response.json()
      setHoroscope(data.horoscope)
    } catch (error) {
      console.error('Payment or request failed:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!isConnected) {
    return <w3m-button /> // or your connect button
  }

  return (
    <div>
      <p>Connected: {address}</p>
      <button onClick={getHoroscope} disabled={loading}>
        {loading ? 'Processing...' : 'Get Horoscope ($0.01)'}
      </button>
      {horoscope && <p>{horoscope}</p>}
    </div>
  )
}
```

### With Wallet Connection UI

```tsx
import { useAccount, useConnect, useDisconnect, useBalance } from 'wagmi'

function WalletStatus() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const { data: balance } = useBalance({ address })

  return (
    <div>
      {isConnected ? (
        <>
          <p>Connected: {address}</p>
          <p>Balance: {balance?.formatted} {balance?.symbol}</p>
          <button onClick={() => disconnect()}>Disconnect</button>
        </>
      ) : (
        <button onClick={() => connect({ connector: connectors[0] })}>
          Connect Wallet
        </button>
      )}
    </div>
  )
}
```

## Vanilla JavaScript (Without React)

```typescript
import { x402Client, wrapFetchWithPayment } from "@x402/fetch"
import { registerExactEvmScheme } from "@x402/evm/exact/client"
import { createWalletClient, custom } from 'viem'
import { base } from 'viem/chains'

async function makePayment() {
  // Request wallet connection
  const accounts = await window.ethereum.request({ 
    method: 'eth_requestAccounts' 
  })
  
  // Create wallet client from browser provider
  const walletClient = createWalletClient({
    account: accounts[0],
    chain: base,
    transport: custom(window.ethereum)
  })

  // Setup x402 client
  const client = new x402Client()
  registerExactEvmScheme(client, { signer: walletClient })
  const fetchWithPayment = wrapFetchWithPayment(fetch, client)

  const response = await fetchWithPayment('https://gg402.vercel.app/horoscope', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      zodiac_sign: 'Aries',
      focus_area: 'career' 
    })
  })

  return response.json()
}
```

## Handling Payment Errors

```tsx
const makeRequest = async () => {
  try {
    const response = await x402Fetch(url, options)
    
    if (response.status === 402) {
      // Payment required but failed
      console.log('Payment failed or was rejected')
      return
    }
    
    return response.json()
  } catch (error) {
    if (error.code === 'USER_REJECTED') {
      // User rejected the transaction
      console.log('User cancelled payment')
    } else if (error.code === 'INSUFFICIENT_FUNDS') {
      // Not enough balance
      console.log('Insufficient wallet balance')
    } else {
      console.error('Request failed:', error)
    }
  }
}
```

## Best Practices

1. **Always show price before payment** - Display the cost before initiating the request
2. **Handle wallet not connected** - Prompt user to connect wallet
3. **Show loading state** - Payment confirmation takes time
4. **Cache results when possible** - Don't pay twice for the same data
5. **Handle insufficient funds gracefully** - Suggest adding funds
