---
title: Semantic Search
description: Finding relevant x402 API endpoints using semantic search
---

# Semantic Search

The x402 API supports semantic search to help you find relevant endpoints by describing what you need.

## Usage

```bash
curl "https://gg402.vercel.app/api/search/specs?q=YOUR_SEARCH_QUERY&limit=20"
```

## Examples

### Find Image-Related APIs

```bash
curl "https://gg402.vercel.app/api/search/specs?q=image+generation&limit=20"
```

### Find Crypto/Price APIs

```bash
curl "https://gg402.vercel.app/api/search/specs?q=crypto+price+bitcoin&limit=10"
```

### Find AI/ML APIs

```bash
curl "https://gg402.vercel.app/api/search/specs?q=AI+machine+learning+text&limit=20"
```

### Find Weather APIs

```bash
curl "https://gg402.vercel.app/api/search/specs?q=weather+forecast&limit=10"
```

## Search Tips

1. **Be specific** - "bitcoin price USD" is better than "crypto"
2. **Use multiple terms** - "image generation dalle" helps narrow results
3. **Describe the use case** - "summarize long text" works well
4. **Combine with filters** - Use `exclude` to get cleaner results

## Combining Search with Field Filtering

```bash
# Search with minimal response (faster)
curl "https://gg402.vercel.app/api/search/specs?q=image+generation&limit=20&exclude=sampleCode,examples"

# Search with only descriptions
curl "https://gg402.vercel.app/api/search/specs?q=crypto+price&limit=20&include=description"

# Search and get full specs for top results
curl "https://gg402.vercel.app/api/search/specs?q=text+summarization&limit=5"
```

## Programmatic Search (TypeScript)

```typescript
interface SearchResult {
  query: string
  count: number
  total: number
  specs: Array<{
    endpoint: string
    method: string
    path: string
    url: string
    price: string
    network: string
    description: string
  }>
}

async function searchAPIs(query: string, limit = 20): Promise<SearchResult> {
  const params = new URLSearchParams({
    q: query,
    limit: limit.toString(),
    exclude: 'sampleCode,examples'
  })

  const response = await fetch(
    `https://gg402.vercel.app/api/search/specs?${params}`
  )

  return response.json()
}

// Usage
const imageAPIs = await searchAPIs('image generation')
console.log(`Found ${imageAPIs.count} image APIs`)

for (const spec of imageAPIs.specs) {
  console.log(`${spec.endpoint} - ${spec.price} - ${spec.description}`)
}
```

## Search Response

```json
{
  "query": "image generation",
  "count": 15,
  "total": 15,
  "pagination": {
    "cursor": null,
    "nextCursor": null,
    "hasMore": false,
    "limit": 20
  },
  "specs": [
    {
      "endpoint": "POST /generate-image",
      "method": "POST",
      "path": "/generate-image",
      "url": "https://gg402.vercel.app/generate-image",
      "price": "$0.01",
      "network": "Base Mainnet",
      "description": "Generate an image from a text prompt using AI"
    }
  ]
}
```
