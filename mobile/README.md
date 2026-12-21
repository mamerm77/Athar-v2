# ATHAR (أثر) — iOS and Android app — v2.95.0

The mobile app wraps the ATHAR web app with Capacitor 8 and adds native features:

| Feature | How |
|---|---|
| Prayer reminders when the app is closed | `@capacitor/local-notifications`, 7 days scheduled ahead, refreshed every time the app opens |
| Voice counting and talking to the guide | `@capacitor-community/speech-recognition` (on-device where the OS supports it) |
| Character voices | `@capacitor-community/text-to-speech` (system voices, Arabic and English) |
| Haptics | `@capacitor/haptics` |
| Sign up / sign in (Google, Apple, email) and private cloud backup | Firebase Authentication + Cloud Firestore via `@capacitor-firebase/authentication` |
| Icons and splash | generated from `assets/` with `@capacitor/assets` |

Guest mode is the default; sign-in is optional.

## 1. Build without any accounts (testing)
Push this folder to a GitHub repository. The workflow `.github/workflows/build.yml` runs automatically and produces:
- **ATHAR-android** → `app-debug.apk` — install on any Android phone (allow "install unknown apps").
- **ATHAR-ios-simulator** → `App.app` for the iOS Simulator on a Mac.

Download them from the run's *Artifacts* section.

## 2. Turn on sign-in (Firebase, free Spark plan is enough)
1. Create a project at console.firebase.google.com.
2. **Authentication › Sign-in method**: enable *Google*, *Email/Password*, and *Apple* (Apple needs an Apple Developer account).
3. **Firestore Database**: create it, then paste `firestore.rules` into the Rules tab and publish.
4. **Web app**: add one, copy its config into `www/firebase-config.js` (and `../athar/firebase-config.js` for the web version).
5. **Android app** (package `app.athar.mobile`): add your SHA-1 fingerprint (`./gradlew signingReport`), download `google-services.json`, and save its contents as the GitHub secret `GOOGLE_SERVICES_JSON`.
6. **iOS app** (bundle `app.athar.mobile`): download `GoogleService-Info.plist`, add it to the *App* target in Xcode once and commit; add its `REVERSED_CLIENT_ID` as a URL scheme (Target › Info › URL Types); add the *Sign in with Apple* capability.

## 2b. Family circles and widget
- Family circles use the same Firestore database; the rules in `firestore.rules` already cover them (invite-only, no browsing).
- Android: long-press the home screen › Widgets › ATHAR to add the widget (today’s count, daily goal, next prayer).

## 2c. Journal (Room)
- On Android, reflections are stored in a Room database (`athar_journal.db`, table `journal_entries`) through the `AtharJournal` plugin in `android/app/src/main/java/app/athar/mobile/journal/`. On iOS and the web they use IndexedDB. Reflections are never uploaded.

## 3. Publish to the stores
- **Google Play** ($25 one-time): create an upload keystore, add secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`; the workflow then also builds a signed `.aab`.
- **App Store** ($99/year): open `ios/App/App.xcodeproj` in Xcode on a Mac, choose your team, Product › Archive, then upload to TestFlight. (Can be automated later with fastlane.)
- Both stores need a privacy policy URL; the data-safety answers are: counts and settings stored on device; with sign-in, email and backup stored in Firebase; no ads, no tracking, no sharing.

## Updating the app
Edit the web app in `../athar`, then run `python3 prepare_mobile.py && npx cap sync`.
