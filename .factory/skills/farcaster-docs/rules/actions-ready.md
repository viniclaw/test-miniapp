---
title: ready
description: Hides the Splash Screen
---

# ready

Hides the Splash Screen. Call this when your app is ready to be displayed.

## Usage

```ts
import { sdk } from '@farcaster/miniapp-sdk'

await sdk.actions.ready()
```

## Parameters

### disableNativeGestures (optional)

- **Type:** `boolean`
- **Default:** `false`

Disable native gestures. Use this option if your frame uses gestures that conflict with native gestures like swipe to dismiss.

## Return Value

`void`
