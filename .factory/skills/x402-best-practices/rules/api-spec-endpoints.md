---
title: API Spec Endpoints
description: Endpoints for AI/developer consumption of API documentation
---

# API Spec Endpoints

The x402 API provides endpoints for discovering and consuming API documentation programmatically.

## GET /api/search/spec

Get detailed spec for a single endpoint.

### Parameters

| Param | Description | Required | Example |
|-------|-------------|----------|---------|
| `method` | HTTP method | Yes | `POST`, `GET` |
| `path` | Endpoint path | Yes | `/horoscope`, `/book_summary` |
| `format` | Output format | No | `markdown` (default), `json` |

### Examples

```bash
# Markdown output (default) - great for pasting into AI
curl "https://gg402.vercel.app/api/search/spec?method=POST&path=/horoscope"

# JSON output - for programmatic use
curl "https://gg402.vercel.app/api/search/spec?method=POST&path=/horoscope&format=json"

# Different endpoint
curl "https://gg402.vercel.app/api/search/spec?method=POST&path=/book_summary&format=markdown"
```

## GET /api/search/specs

List all endpoints with configurable output and pagination.

### Parameters

| Param | Description | Example |
|-------|-------------|---------|
| `q` | Semantic search query | `crypto price`, `image generation` |
| `cursor` | Pagination cursor (endpoint key) | `POST%20/horoscope` |
| `limit` | Results per page (default: 50, max: 1500) | `100`, `1500` |
| `exclude` | Fields to exclude (comma-separated) | `sampleCode,examples` |
| `include` | Fields to include only (comma-separated) | `description,inputSchema` |
| `format` | Output format | `json` (default), `markdown` |

### Excludable/Includable Fields

- `inputSchema`
- `outputSchema`
- `examples`
- `sampleCode`
- `description`

### Examples

```bash
# Get ALL endpoints (concise - no code/examples)
curl "https://gg402.vercel.app/api/search/specs?limit=1500&exclude=sampleCode,examples"

# Get ALL endpoints (super minimal - just basics)
curl "https://gg402.vercel.app/api/search/specs?limit=1500&exclude=sampleCode,examples,outputSchema,inputSchema"

# Only include description and input schema
curl "https://gg402.vercel.app/api/search/specs?limit=1500&include=description,inputSchema"

# Full specs with everything (slower, larger response)
curl "https://gg402.vercel.app/api/search/specs?limit=100"
```

## Response Structure

```json
{
  "query": null,
  "count": 100,
  "total": 247,
  "pagination": {
    "cursor": null,
    "nextCursor": "POST /some-endpoint",
    "hasMore": true,
    "limit": 100
  },
  "specs": [
    {
      "endpoint": "POST /horoscope",
      "method": "POST",
      "path": "/horoscope",
      "url": "https://gg402.vercel.app/horoscope",
      "price": "$0.001",
      "network": "Base Mainnet",
      "description": "Get daily horoscope for a zodiac sign",
      "inputSchema": {
        "sign": { "type": "string", "description": "Zodiac sign" }
      },
      "outputSchema": {
        "horoscope": { "type": "string" }
      },
      "sampleCode": "// Install: npm install @x402/fetch...",
      "examples": [
        { "input": { "sign": "aries" }, "output": { "horoscope": "..." } }
      ]
    }
  ]
}
```

## Quick Reference URLs

| Use Case | URL |
|----------|-----|
| All endpoints (minimal) | `/api/search/specs?limit=1500&exclude=sampleCode,examples,outputSchema` |
| All endpoints (with schemas) | `/api/search/specs?limit=1500&exclude=sampleCode,examples` |
| Single endpoint (markdown) | `/api/search/spec?method=POST&path=/horoscope` |
| Single endpoint (json) | `/api/search/spec?method=POST&path=/horoscope&format=json` |
| Search endpoints | `/api/search/specs?q=your+search+query` |
