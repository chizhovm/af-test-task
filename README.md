# Autofixer - Cockpit (take-home)

Expo SDK 58 + React Native + TypeScript. Local JSON data only - no backend or auth.

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Start Metro / Expo:

```bash
npx expo start
```

3. Open the app in **Expo Go**:
   - Install **Expo Go** on your phone (App Store / Google Play).
   - Keep the phone and computer on the same Wi-Fi network.
   - Scan the QR code from the terminal:
     - iOS: system Camera app or Expo Go
     - Android: directly in Expo Go

Alternatively, press `a` in the terminal to launch an Android emulator.

If Metro gets stuck after native / Babel changes:

```bash
npx expo start -c
```

## What the home screen shows

Cockpit is the driver's view for a single car: you immediately see whether the vehicle is OK, what needs attention, and what to do next.
The large health score (0-100) and short status line come from the score plus open signals.
The "next action" block highlights the nearest service item, and the signals list lets you acknowledge items locally (marked done + light haptic).
The "Show insight" button opens a bottom sheet with a random tip, a workshop image, and a spend chart - a different insight every time.

## What I'd do next (with more time)

- Persist acknowledged signals (AsyncStorage) and lightly recalculate health after actions.
- Separate illustrations per insight `imageKey`, plus a deep-link into booking a service visit.
- Unit tests for selectors (`getHealthState`, `pickRandomInsight`) and a smoke test for opening the sheet.

## AI workflow

Built in Cursor on top of the existing Expo scaffold (no create-expo-app / no Router).
I checked SDK 58 docs (Haptics, Image), added `babel.config.js` + `babel-preset-expo` for Reanimated, and fixed mojibake in `mock.json` (ASCII `-` instead of em dashes).
Self-check: `npx tsc --noEmit` (clean) and a pass over `src/data` vs `src/components`.
