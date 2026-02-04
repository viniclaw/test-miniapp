---
title: requestCameraAndMicrophoneAccess
description: Request permission to access the device's camera and microphone
---

# requestCameraAndMicrophoneAccess

Request permission to access the device's camera and microphone. This method triggers a permission dialog in the host app and stores the user's preference.

**Note:** This is an experimental feature that stores camera and microphone permission settings per mini app.

## Platform Support

| Platform | Supported | Notes |
|----------|-----------|-------|
| iOS      | ✅         | Full support with domain-level permissions |
| Android  | ✅         | Supported (permissions work differently than iOS) |
| Web      | ❌         | Not currently supported |

**Warning:** Camera and microphone access is not supported in web mini apps. The action will always reject on web platforms.

## Usage

```ts
import { sdk } from '@farcaster/miniapp-sdk'

try {
  await sdk.actions.requestCameraAndMicrophoneAccess()
  console.log('Camera and microphone access granted')
} catch (error) {
  console.log('Camera and microphone access denied')
}
```

## Return Value

Returns a `Promise<void>` that:
- **Resolves** when the user grants permission
- **Rejects** when the user denies permission or dismisses the dialog

## Feature Detection

```ts
import { sdk } from '@farcaster/miniapp-sdk'

const context = await sdk.context
if (context.features?.cameraAndMicrophoneAccess) {
  // Feature is supported and permissions have been granted
} else {
  // Feature is not supported or permissions not granted
}
```

## Permissions

- The permission dialog will only be shown once per mini app
- If the user has previously granted or denied permissions, the stored preference is used
- Users can revoke permissions via the mini app options menu

## Example: Video Recording

```ts
import { sdk } from '@farcaster/miniapp-sdk'

async function startVideoRecording() {
  try {
    await sdk.actions.requestCameraAndMicrophoneAccess()
    
    const stream = await navigator.mediaDevices.getUserMedia({ 
      video: true, 
      audio: true 
    })
    
    const videoElement = document.querySelector('video')
    if (videoElement) {
      videoElement.srcObject = stream
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'NotAllowedError') {
      alert('Camera and microphone access is required for video recording')
    } else {
      console.error('Failed to start recording:', error)
    }
  }
}
```
