---
title: Back Navigation
description: Support back navigation in your mini app
---

# Back Navigation

Integrate with a back navigation control provided by the Farcaster client.

## Usage

If your application is already using browser-based navigation, you can integrate in one line:

```ts
await sdk.back.enableWebNavigation();
```

When there is a page to go back to, a back control will be made available to the user.

Otherwise, you can set a custom back handler and show the back control:

```ts
sdk.back.onback = () => {
  // trigger back in your app
}

await sdk.back.show();
```

## Back Control

The back control varies depending on the user's device and platform:
- A clickable button in the header on web
- A horizontal swipe left gesture on iOS
- The Android native back control (swipe gesture or hardware/virtual button)

## Web Navigation Integration

The SDK can automatically integrate with web navigation APIs.

### `enableWebNavigation()`

Enables automatic integration with the browser's navigation system:
- Uses the modern Navigation API when available; the back button will automatically be shown/hidden based on `canGoBack`
- Falls back to the History API in browsers where Navigation is not supported; the back button will always be shown

```ts
await sdk.back.enableWebNavigation();
```

### `disableWebNavigation()`

Disables web navigation integration.

```ts
await sdk.back.disableWebNavigation();
```

## Properties

### `enabled`
- **Type**: `boolean`
- **Description**: Whether back navigation is currently enabled

### `onback`
- **Type**: `() => unknown`
- **Description**: Function to call when a back event is triggered. You don't need to set this when using `enableWebNavigation`.

## Methods

### `show()`

Makes the back button visible.

```ts
await sdk.back.show();
```

### `hide()`

Hides the back button.

```ts
await sdk.back.hide();
```

## Events

When a user triggers the back control the SDK will emit a `backNavigationTriggered` event. You can add an event listener on `sdk` or use `sdk.back.onback` to respond.

If using `enableWebNavigation`, this event will automatically trigger browser navigation. Otherwise, listen and respond appropriately.

## Availability

Check if back control is supported:

```ts
import { sdk } from '@farcaster/miniapp-sdk'

const capabilities = await sdk.getCapabilities()

if (capabilities.includes('back')) {
  await sdk.back.enableWebNavigation();
} else {
  // show a back button within your app
}
```

## Example: Web Navigation

```tsx
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    sdk.back.enableWebNavigation();
  }, []);

  return (
    <div>
      {/* Your app content */}
    </div>
  );
}
```

## Example: Manual

```tsx
function NavigationExample() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    if (currentPage === 'home') {
      sdk.back.show();
    } else {
      sdk.back.hide();
    }
  }, [currentPage]);

  const handleBack = () => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
    }
  };

  useEffect(() => {
    sdk.on('backNavigationTriggered', handleBack);
    return () => sdk.off('backNavigationTriggered', handleBack);
  }, [currentPage]);

  return (
    <div>
      {currentPage === 'home' ? (
        <HomePage onNavigate={setCurrentPage} />
      ) : (
        <SubPage />
      )}
    </div>
  );
}
```
