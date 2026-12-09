# Agent notes â€” Autofixer test task

Expo SDK React Native app. Prefer mobile-first patterns.

## Expo docs (do not trust training data)

1. Read `expo` major version in `package.json`.
2. Use https://docs.expo.dev/versions/v{MAJOR}.0.0/ and https://docs.expo.dev/llms.txt

## This assignment (constraints)

- **Single home screen** â€” do **not** add Expo Router unless explicitly asked.
- UI copy in **Polish**. Agent prompts may stay in English.
- Local JSON data only â€” no backend/auth.
- Required UX: data-driven home (Cockpit), button â†’ bottom sheet with random text + image + chart, Reanimated/gesture feel, `expo-haptics`.
- Root is wrapped with `GestureHandlerRootView`, `SafeAreaProvider`, `BottomSheetModalProvider`.

## Commands

```bash
npx expo install <package>
npx expo start
npx expo start -c
npx tsc --noEmit
npx expo-doctor
```