# Jamaat Kharcha — React Native / Expo project

Requested project files:
- App.tsx
- app.json
- eas.json
- package.json

The Stage 26 app is bundled locally in `assets/appHtml.ts` and rendered by
React Native WebView. This is an Expo/React Native Android shell around the
existing HTML app, not a full native rewrite of each screen.

## Build an Android APK
1. Install Node.js LTS on a computer.
2. Extract this ZIP and open a terminal in the project folder.
3. Run `npm install`.
4. Install EAS CLI: `npm install -g eas-cli`.
5. Sign in: `eas login`.
6. Run `eas build:configure`.
7. Build: `eas build --platform android --profile preview`.
8. Download the APK from the Expo build page when the cloud build finishes.
