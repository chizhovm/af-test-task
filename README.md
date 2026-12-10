# Autofixer - Cockpit (zadanie praktyczne)

Expo SDK 58 + React Native + TypeScript. Lokalne dane JSON, bez backendu i auth.

## Uruchomienie

```bash
npm install
npx expo start
```

Potem otwórz projekt w **Expo Go** (telefon w tej samej sieci) albo wciśnij `a` w terminalu dla emulatora Android.
Jeśli Metro się zasępia po zmianach natywnych: `npx expo start -c`.

## Co pokazuje ekran główny

Cockpit to widok kierowcy dla jednego auta: od razu widać, czy pojazd jest OK, na co uważać i co zrobić dalej.
Duża ocena stanu (0-100) i krótki status po polsku wynikają z wyniku oraz otwartych sygnałów.
Blok "następne działanie" pokazuje najbliższy serwis, a lista sygnałów pozwala odhaczyć rzeczy lokalnie (załatwione + lekki haptic).
Przycisk "Pokaż insight" otwiera bottom sheet z losową radą, zdjęciem warsztatu i wykresem wydatków - za każdym razem inny insight.

## Co dalej (gdyby było więcej czasu)

- Persystencja odhaczonych sygnałów (AsyncStorage) i lekkie przeliczanie health po akcjach.
- Osobne ilustracje per `imageKey` insightu oraz deep-link do planowania wizyty serwisowej.
- Testy jednostkowe selectorów (`getHealthState`, `pickRandomInsight`) i smoke test otwarcia sheeta.

## Workflow z AI

Budowane w Cursorze na gotowym scaffoldzie Expo (bez create-expo-app / bez Routera).
Sprawdzałem SDK 58 docs (Haptics, Image), dopisaliśmy `babel.config.js` + `babel-preset-expo` pod Reanimated, naprawiłem mojibake w `mock.json` (ASCII `-` zamiast em dash).
Weryfikacja własna: `npx tsc --noEmit` (czysto) oraz przegląd struktury `src/data` vs `src/components`.
