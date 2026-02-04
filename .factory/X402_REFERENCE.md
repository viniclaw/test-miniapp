# x402 Service Integration Reference

## Overview

This document provides a reference for integrating x402 micropayment services into the application. 

## Endpoint Search

### Get ALL endpoints (concise - no code/examples)
curl "https://gg402.vercel.app/api/search/specs?limit=1500&exclude=sampleCode,examples"

### Get ALL endpoints (super minimal - just basics)
curl "https://gg402.vercel.app/api/search/specs?limit=1500&exclude=sampleCode,examples,outputSchema,inputSchema"

### Only include description and input schema
curl "https://gg402.vercel.app/api/search/specs?limit=1500&include=description,inputSchema"

### Semantic search - find image-related APIs
curl "https://gg402.vercel.app/api/search/specs?q=image+generation&limit=20"

### Semantic search - find crypto/price APIs
curl "https://gg402.vercel.app/api/search/specs?q=crypto+price+bitcoin&limit=10"

### Paginated - first page
curl "https://gg402.vercel.app/api/search/specs?limit=100"

### Paginated - next page (use nextCursor from previous response)
curl "https://gg402.vercel.app/api/search/specs?limit=100&cursor=POST%20/horoscope"

#### Markdown format
curl "https://gg402.vercel.app/api/search/specs?limit=50&format=markdown"

### Full specs with everything (slower, larger response)
curl "https://gg402.vercel.app/api/search/specs?limit=100"

## Endpoint Selection Rules

CRITICAL SELECTION RULES:
1. PRIORITIZE EXACT MATCHES: If the user mentions a specific domain (e.g., "recipe", "cooking", "ingredients"), STRONGLY prefer endpoints whose description or resource URL contains those exact keywords.
2. Check the "relevanceScore" field - higher scores indicate better matches.
3. If an endpoint's description directly matches the user's intent (e.g., "recipe" endpoint for recipe requests), it should be your TOP priority.
4. Look at "inputFields" to understand what parameters the endpoint expects and implement them for the user.

Your task:
1. Analyze the user's request carefully
2. Identify the PRIMARY intent (e.g., "recipe generation", "web search", "chat completion")
3. Understand if the Miniapp user is building requires an x402 service. If so, continue:
4. Select the MOST RELEVANT endpoint(s) that DIRECTLY match the user's intent (max 5)
5. For each selection, understand the required parameters to implement them
6. If multiple endpoints could work, prefer the one with the highest relevanceScore

---

## Implementation Files

### Core Files (DO NOT MODIFY)

| File | Purpose |
|------|---------|
| `packages/nextjs/hooks/useX402Fetch.ts` | React hook providing x402-enabled fetch |
| `packages/nextjs/services/x402/config.ts` | Service configuration & error handling utilities |

### Example Implementation (Reference These)

| File | Purpose |
|------|---------|
| `packages/nextjs/components/x402/HoroscopeWidget.tsx` | Example widget component |
| `packages/nextjs/app/x402/page.tsx` | Example page |

---

## Quick Start: Adding a New x402 Service

### Step 1: Add Service Config

In `packages/nextjs/services/x402/config.ts`, add:

```typescript
export const NEW_SERVICE: X402ServiceConfig = {
  endpoint: "https://gg402.vercel.app/your-endpoint",
  method: "POST",
  description: "Description for UI",
};
```

### Step 2: Create Widget Component

Copy `packages/nextjs/components/x402/HoroscopeWidget.tsx` to a new file and adapt:

**Key changes needed:**

1. **Import your service config and error utilities:**
```typescript
import { NEW_SERVICE, parseX402Error } from "~~/services/x402/config";
```

2. **Define input options based on endpoint's inputFields:**
```typescript
const OPTIONS = [
  { value: "option1", label: "Option 1" },
  // ... based on endpoint requirements
] as const;
```

3. **Define response type from endpoint documentation:**
```typescript
interface ServiceResponse {
  result: string;
  // ... fields based on endpoint response
}
```

4. **Update request body in handleSubmit:**
```typescript
const body = {
  param1: selectedOption,
  param2: otherInput,
  // ... based on endpoint's inputFields
};

// Make direct x402 request - no proxy needed
const response = await fetchWithPayment(NEW_SERVICE.endpoint, {
  method: NEW_SERVICE.method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
```

5. **Handle x402-specific errors:**
```typescript
if (!response.ok) {
  // Check for x402 payment errors first
  if (response.status === 402) {
    const x402Error = parseX402Error(response);
    if (x402Error) {
      throw new Error(x402Error);
    }
  }
  const errorText = await response.text();
  throw new Error(`Request failed: ${response.status} ${errorText}`);
}
```

6. **Update result display** to show the response fields.

### Step 3: Create Page

Copy `packages/nextjs/app/x402/page.tsx` to new route (e.g., `app/new-service/page.tsx`) and import your widget.

---

## How x402 Payment Flow Works

1. Client calls endpoint directly → Server returns **402 Payment Required**
2. `useX402Fetch` hook automatically parses payment requirements
3. User's wallet prompts for payment signature
4. Hook retries request with payment proof
5. Server validates and returns actual response

**Key Points:**
- Pricing is DYNAMIC - fetched from 402 response, never hardcoded
- Requests are made directly to the x402 service (no proxy needed)
- User must be on correct network (usually Base Mainnet)
- User must have sufficient USDC balance for payment

---

## Error Handling

The `services/x402/config.ts` provides utilities for handling x402 errors:

### Available Utilities

```typescript
// Parse user-friendly error message from 402 response
parseX402Error(response: Response): string | null

// Parse full payment required object
parseX402PaymentRequired(response: Response): X402PaymentRequired | null

// Error messages mapping
X402_ERROR_MESSAGES: Record<string, string>
```

### Common x402 Errors

| Error Code | User-Friendly Message |
|------------|----------------------|
| `insufficient_funds` | Insufficient USDC balance. Please add USDC to your wallet on Base network. |
| `payment_required` | Payment is required for this service. |
| `invalid_signature` | Payment signature is invalid. Please try again. |
| `expired` | Payment authorization expired. Please try again. |
| `invalid_network` | Wrong network. Please switch to Base network. |

---

## Network Requirements

Most x402 services require:
- **Network**: Base Mainnet (Chain ID 8453)
- **Payment Asset**: USDC on Base
- **Gas**: ETH on Base for transaction fees

---

## useX402Fetch Hook

The hook uses the new x402 API:

```typescript
import { ExactEvmScheme } from "@x402/evm";
import { wrapFetchWithPaymentFromConfig } from "@x402/fetch";

// Creates wrapped fetch with payment handling
const wrappedFetch = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: "eip155:8453", client: new ExactEvmScheme(account) }],
});
```

**Returns:**
- `fetchWithPayment` - The x402-wrapped fetch function
- `isReady` - Boolean indicating wallet is connected
- `isLoading` - Boolean indicating wallet is initializing

---

## Dependencies

Already installed:
```json
{
  "@x402/fetch": "^2.2.0",
  "@x402/evm": "^2.2.0"
}
```

---

## CORS Requirements (For x402 Service Providers)

If you're hosting your own x402 service, ensure proper CORS headers:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Access-Control-Allow-Origin", "value": "*" },
        { "key": "Access-Control-Allow-Methods", "value": "GET, POST, OPTIONS" },
        { "key": "Access-Control-Allow-Headers", "value": "Content-Type, X-Payment, X-Payment-Response, Authorization, Payment-Signature, Access-Control-Expose-Headers" },
        { "key": "Access-Control-Expose-Headers", "value": "payment-required, Payment-Required, payment-response, Payment-Response, X-Payment-Response, www-authenticate, WWW-Authenticate" },
        { "key": "Access-Control-Max-Age", "value": "86400" }
      ]
    }
  ]
}
```

**Note:** The `Access-Control-Expose-Headers` in `Allow-Headers` is needed as a workaround for a bug in the x402 client library that incorrectly sends this as a request header.
