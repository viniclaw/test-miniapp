---
title: viewProfile
description: Displays a user's Farcaster profile
---

# viewProfile

Displays a user's Farcaster profile.

## Usage

```ts
import { sdk } from '@farcaster/miniapp-sdk'

await sdk.actions.viewProfile({ 
  fid: 6841
})
```

## Parameters

### fid

- **Type:** `number`

Farcaster ID of the user whose profile to view.

## Return Value

`void`
