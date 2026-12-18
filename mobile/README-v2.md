# ATHAR v2 — mobile project (Capacitor)

`www/` holds the new ATHAR v2 (no 3D). Fonts, Mushaf pages, library and prayer engine are all local, so the app works offline (audio streams from EveryAyah unless downloaded in Offline audio).

## Build
1. `npm install`
2. `npx capacitor-assets generate` (Emerald icon + splash from assets/), then `npx cap sync`  (copies www into the Android/iOS projects)
3. Android: `npx cap open android` → Build › Generate Signed Bundle.  iOS (Mac): `npx cap open ios` → Product › Archive.

## Native features used by v2
- Local notifications: prayer alerts for the next 7 days (Prayers › Prayer alerts)
- Speech recognition (ar-SA): recitation check
- Haptics, status bar, Android back button
- CapacitorHttp: offline audio downloads

Permissions to keep in the native projects: microphone + speech recognition (iOS Info.plist: NSMicrophoneUsageDescription, NSSpeechRecognitionUsageDescription), notifications (Android 13+: POST_NOTIFICATIONS; exact alarms optional).
Religious content is a draft pending review by a qualified scholar.

## Adhan sound for notifications
Users can choose any adhan recording inside the app (Reminders → Adhan); it plays in the app at prayer time.
For the sound to play with a notification while the app is closed, bundle the recording you have permission to use:
- Android: copy it as `android/app/src/main/res/raw/adhan.wav` (and optionally `adhan_fajr.wav`).
- iOS: add `adhan.wav` (and optionally `adhan_fajr.wav`) to the App target in Xcode; iOS notification sounds must be 30 seconds or shorter.
Then run `npx cap sync`. The app already asks for these file names when the adhan switch is on.

## Ambient sounds in the background
The birds/crickets/breeze are generated on the device with Web Audio (no recordings).
- iOS: to keep them playing with the screen locked, add `audio` to UIBackgroundModes in `ios/App/App/Info.plist`.
- Android: WebView audio pauses when the app is backgrounded unless a foreground media service is added (e.g. a media-session plugin).

## Races (community challenges) — connecting the server
The Races screen works locally now and sends nothing until a Firebase project is added.
1. Create a Firebase project, add a Web app, enable **Authentication → Anonymous** and **Firestore**.
2. Paste the web config into `www/firebase-config.js` as `window.ATHAR_FIREBASE = {...}`.
3. Deploy `firebase/firestore.rules`.
4. Rebuild `www/vendor/firebase.mjs` so it also exports `signInAnonymously` (the current bundle lacks it).
5. Before scaling, move totals and rankings to a Cloud Function with `orderBy/limit` (the client now reads all entries of a race, which is fine for a pilot only).

## Home-screen widgets

The app sends its figures to the widgets every minute and whenever it goes to the background
(next four days of prayer times, istighfar today and goal, dhikr, reading pages, khatmah %, ayah of the day).

### Android (ready)
Two widgets, built with Jetpack Glance — nothing to set up:
- **ATHAR** (resizable): small = next prayer and time left; medium = + istighfar progress; large = + today's five prayers, dhikr, pages, khatmah.
- **ATHAR · Ayah**: the ayah of the day.
Long-press the home screen → Widgets → ATHAR. The next prayer is worked out on the phone, so it stays right even if the app is not opened for days (it has four days of times).

### iOS (one step in Xcode)
The bridge plugin (`App/AtharWidgetPlugin.swift`), its registration (`App/AtharViewController.swift`) and the App Group
entitlement are already in the project. Add the widget extension once:
1. Xcode → File → New → Target → **Widget Extension**, name it `AtharWidgetExtension`, untick "Include Configuration App Intent".
2. Delete the Swift file Xcode generates and add `AtharWidgetExtension/AtharWidget.swift` and `Info.plist` from this folder to the new target.
3. In both the App target and the widget target: Signing & Capabilities → + App Groups → `group.app.athar.mobile`
   (the entitlements files are in `App/App.entitlements` and `AtharWidgetExtension/AtharWidgetExtension.entitlements`).
4. Build and run, then long-press the home screen → + → ATHAR. Widgets: **ATHAR · Prayer** (small/medium/large) and **ATHAR · Ayah**.
