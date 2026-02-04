---
title: Pagination
description: Paginating through x402 API endpoint listings
---

# Pagination

When listing all endpoints, use pagination to handle large result sets efficiently.

## Basic Pagination

```bash
# First page (100 results)
curl "https://gg402.vercel.app/api/search/specs?limit=100"

# Next page (use nextCursor from previous response)
curl "https://gg402.vercel.app/api/search/specs?limit=100&cursor=POST%20/horoscope"
```

## Pagination Parameters

| Param | Description | Default | Max |
|-------|-------------|---------|-----|
| `limit` | Results per page | 50 | 1500 |
| `cursor` | Pagination cursor (endpoint key) | null | - |

## Response Pagination Object

```json
{
  "pagination": {
    "cursor": null,
    "nextCursor": "POST /some-endpoint",
    "hasMore": true,
    "limit": 100
  }
}
```

- `cursor` - Current cursor (null for first page)
- `nextCursor` - Cursor for next page (null if no more pages)
- `hasMore` - Whether more results exist
- `limit` - Current page size

## Fetching All Endpoints

### One Request (Up to 1500)

If you need all endpoints at once:

```bash
curl "https://gg402.vercel.app/api/search/specs?limit=1500&exclude=sampleCode,examples"
```

### Paginated (TypeScript)

```typescript
interface PaginatedResponse {
  count: number
  total: number
  pagination: {
    cursor: string | null
    nextCursor: string | null
    hasMore: boolean
    limit: number
  }
  specs: Array<{
    endpoint: string
    method: string
    path: string
    url: string
    price: string
    description: string
  }>
}

async function fetchAllEndpoints(): Promise<PaginatedResponse['specs']> {
  const allSpecs: PaginatedResponse['specs'] = []
  let cursor: string | null = null

  do {
    const params = new URLSearchParams({
      limit: '100',
      exclude: 'sampleCode,examples'
    })
    
    if (cursor) {
      params.set('cursor', cursor)
    }

    const response = await fetch(
      `https://gg402.vercel.app/api/search/specs?${params}`
    )
    const data: PaginatedResponse = await response.json()

    allSpecs.push(...data.specs)
    cursor = data.pagination.nextCursor

    console.log(`Fetched ${allSpecs.length}/${data.total} endpoints`)

  } while (cursor)

  return allSpecs
}

// Usage
const allEndpoints = await fetchAllEndpoints()
console.log(`Total: ${allEndpoints.length} endpoints`)
```

## Efficient Strategies

### Strategy 1: Get Everything Minimal

Best for building a local index:

```bash
curl "https://gg402.vercel.app/api/search/specs?limit=1500&exclude=sampleCode,examples,outputSchema,inputSchema"
```

### Strategy 2: Get Everything With Schemas

For detailed local index:

```bash
curl "https://gg402.vercel.app/api/search/specs?limit=1500&exclude=sampleCode,examples"
```

### Strategy 3: Paginate for Full Details

When you need complete specs including code samples:

```typescript
// Page through with full details
let cursor = null
do {
  const url = cursor 
    ? `https://gg402.vercel.app/api/search/specs?limit=50&cursor=${encodeURIComponent(cursor)}`
    : `https://gg402.vercel.app/api/search/specs?limit=50`
  
  const response = await fetch(url)
  const data = await response.json()
  
  // Process data.specs with full details
  processSpecs(data.specs)
  
  cursor = data.pagination.nextCursor
} while (cursor)
```

## URL Encoding

The cursor value is an endpoint key like `POST /horoscope`. When using in URL:

```bash
# Encode the space as %20
curl "https://gg402.vercel.app/api/search/specs?cursor=POST%20/horoscope"
```

In JavaScript:

```typescript
const cursor = "POST /horoscope"
const url = `https://gg402.vercel.app/api/search/specs?cursor=${encodeURIComponent(cursor)}`
```
