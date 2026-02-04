---
title: openUrl
description: Opens an external URL
---

# openUrl

Opens an external URL.

If a user is on mobile `openUrl` can be used to deeplink users into different parts of the Farcaster client they are using.

## Usage

```ts
import { sdk } from '@farcaster/miniapp-sdk'

// Pass URL as a string
await sdk.actions.openUrl('https://farcaster.xyz')

// Or pass URL as an object
await sdk.actions.openUrl({ url: 'https://farcaster.xyz' })
```

## Return Value

`void`
