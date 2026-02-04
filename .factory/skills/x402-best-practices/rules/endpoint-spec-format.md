---
title: Endpoint Spec Format
description: Understanding the full endpoint spec format returned by the API
---

# Endpoint Spec Format

When you query `/api/search/spec` for a specific endpoint, you get a comprehensive spec. Here's an example:

## Example: Horoscope Endpoint

**Endpoint:** `POST https://gg402.vercel.app/horoscope`

### Overview

| Property | Value |
|----------|-------|
| Method | POST |
| Price | $0.01 |
| Network | Base Mainnet |
| Path | /horoscope |

### Input Schema

```json
{
  "method": "POST",
  "type": "http",
  "bodyType": "json",
  "bodyFields": {
    "zodiac_sign": {
      "type": "string",
      "required": true,
      "description": "The user's zodiac sign, e.g., 'Leo' or 'Sagittarius'."
    },
    "focus_area": {
      "type": "string",
      "required": false,
      "description": "Specific area to focus on, e.g., 'love', 'career', or 'health' (default: general)."
    }
  }
}
```

### Output Schema

```json
{
  "type": "object",
  "properties": {
    "horoscope": {
      "type": "string",
      "description": "The generated horoscope text."
    },
    "lucky_number": {
      "type": "number",
      "description": "A lucky number for the day."
    },
    "advice": {
      "type": "string",
      "description": "Practical advice based on the horoscope."
    }
  },
  "required": ["horoscope", "lucky_number", "advice"]
}
```

### Sample Inputs

```json
// Example 1: With focus area
{
  "zodiac_sign": "Scorpio",
  "focus_area": "health"
}

// Example 2: General horoscope
{
  "zodiac_sign": "Aquarius"
}

// Example 3: Love focus
{
  "zodiac_sign": "Leo",
  "focus_area": "love"
}
```

### Sample Code (JavaScript - Server-Side)

```javascript
import { x402Client, wrapFetchWithPayment } from "@x402/fetch";
import { registerExactEvmScheme } from "@x402/evm/exact/client";
import { privateKeyToAccount } from "viem/accounts";

const signer = privateKeyToAccount(process.env.PRIVATE_KEY);
const client = new x402Client();
registerExactEvmScheme(client, { signer });
const fetchWithPayment = wrapFetchWithPayment(fetch, client);

const response = await fetchWithPayment("https://gg402.vercel.app/horoscope", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    "zodiac_sign": "Scorpio",
    "focus_area": "health"
  })
});

const data = await response.json();
console.log(data);
```

### Sample Code (cURL - Testing Only)

```bash
# Note: cURL without payment headers will return 402 Payment Required
curl -X POST "https://gg402.vercel.app/horoscope" \
  -H "Content-Type: application/json" \
  -d '{"zodiac_sign":"Scorpio","focus_area":"health"}'
```

### Example Response

```json
{
  "horoscope": "Dear Scorpio, today your health takes center stage with energies urging you to prioritize self-care. Pay attention to any subtle signals from your body, as emotional tensions might manifest physically. Embrace rest and hydration to maintain your intense vitality.",
  "lucky_number": 7,
  "advice": "Incorporate short mindfulness sessions into your routine to alleviate stress, and consider a gentle walk to boost your energy levels.",
  "processedAt": "2026-01-17T02:24:29.426Z"
}
```

## Spec Fields Reference

| Field | Description |
|-------|-------------|
| `endpoint` | Full endpoint identifier (e.g., `POST /horoscope`) |
| `method` | HTTP method |
| `path` | URL path |
| `url` | Full URL |
| `price` | Cost per request |
| `network` | Blockchain network for payment |
| `description` | What the endpoint does |
| `inputSchema` | JSON schema for request body |
| `outputSchema` | JSON schema for response |
| `sampleCode` | Ready-to-use code examples |
| `examples` | Input/output example pairs |

## Using Specs in Your App

```typescript
// Fetch a spec and use it to make a request
async function callEndpoint(method: string, path: string, input: object) {
  // 1. Get the spec
  const specUrl = `https://gg402.vercel.app/api/search/spec?method=${method}&path=${encodeURIComponent(path)}&format=json`
  const specResponse = await fetch(specUrl)
  const spec = await specResponse.json()

  console.log(`Calling ${spec.endpoint} - Price: ${spec.price}`)

  // 2. Make the paid request
  const response = await fetchWithPayment(spec.url, {
    method: spec.method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  })

  return response.json()
}

// Usage
const result = await callEndpoint("POST", "/horoscope", {
  zodiac_sign: "Leo",
  focus_area: "career"
})
```
