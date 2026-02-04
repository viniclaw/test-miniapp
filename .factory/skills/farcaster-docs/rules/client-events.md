---
title: Client Events
description: Receive events when users change their settings for your app
---

# Client Events

When a user interacts with your app, events will be sent from the Farcaster client to your application client.

Farcaster clients emit events directly to your app client while it is open that can be used to update your UI in response to user actions.

## Usage

To listen to events, use `sdk.on` to register callbacks:

```ts
sdk.on('miniappAdded', () => {
  // Handle app added
})

sdk.on('notificationsEnabled', () => {
  // Handle notifications enabled
})
```

Listeners can be cleaned up with `sdk.removeListener()` or `sdk.removeAllListeners()`.

## Events

### miniappAdded

The user added the Mini App.

### miniappRemoved

The user removed the Mini App.

### notificationsEnabled

The user enabled notifications after previously having them disabled.

### notificationsDisabled

The user disabled notifications.

## Example

```ts
import { sdk } from '@farcaster/miniapp-sdk'

function setupEventListeners() {
  const handleAdded = () => {
    console.log('User added the app!')
    // Update UI to reflect added state
  }

  const handleRemoved = () => {
    console.log('User removed the app')
    // Update UI to reflect removed state
  }

  const handleNotificationsEnabled = () => {
    console.log('Notifications enabled')
    // Enable notification-related features
  }

  const handleNotificationsDisabled = () => {
    console.log('Notifications disabled')
    // Disable notification-related features
  }

  sdk.on('miniappAdded', handleAdded)
  sdk.on('miniappRemoved', handleRemoved)
  sdk.on('notificationsEnabled', handleNotificationsEnabled)
  sdk.on('notificationsDisabled', handleNotificationsDisabled)

  // Cleanup function
  return () => {
    sdk.removeListener('miniappAdded', handleAdded)
    sdk.removeListener('miniappRemoved', handleRemoved)
    sdk.removeListener('notificationsEnabled', handleNotificationsEnabled)
    sdk.removeListener('notificationsDisabled', handleNotificationsDisabled)
  }
}
```
