---
title: swapToken
description: Open the swap form with pre-filled tokens
---

# swapToken

Open the swap form with pre-filled tokens. The user will be able to modify the swap before executing the transaction.

## Usage

```ts
import { sdk } from '@farcaster/miniapp-sdk'

await sdk.actions.swapToken({ 
  sellToken: "eip155:8453/erc20:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  buyToken: "eip155:10/native",
  sellAmount: "1000000",
})
```

## Parameters

### sellToken (optional)

- **Type:** `string`

CAIP-19 asset ID

Example - Base USDC: `eip155:8453/erc20:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`

### buyToken (optional)

- **Type:** `string`

CAIP-19 asset ID

Example - OP ETH: `eip155:10/native`

### sellAmount (optional)

- **Type:** `string`

Sell token amount, as numeric string

Example - 1 USDC: `1000000`

## Return Value

```ts
type SwapTokenDetails = {
  /**
   * Array of tx identifiers in order of execution.
   * Some swaps will have both an approval and swap tx.
   */
  transactions: `0x${string}`[];
};

type SwapTokenErrorDetails = {
  error: string;
  message?: string;
};

export type SwapErrorReason = "rejected_by_user" | "swap_failed";

export type SwapTokenResult =
  | {
      success: true;
      swap: SwapTokenDetails;
    }
  | {
      success: false;
      reason: SwapErrorReason;
      error?: SwapTokenErrorDetails;
    };
```
