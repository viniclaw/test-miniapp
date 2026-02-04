---
title: viewToken
description: Displays a token
---

# viewToken

Displays a token.

## Usage

```ts
import { sdk } from '@farcaster/miniapp-sdk'

await sdk.actions.viewToken({ 
  token: "eip155:8453/erc20:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"
})
```

## Parameters

### token

- **Type:** `string`

CAIP-19 asset ID

Example - Base USDC: `eip155:8453/erc20:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`

## Return Value

`void`
