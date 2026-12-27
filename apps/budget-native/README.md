# Budget Tracker (native)

Expo / React Native app (Expo SDK 58, RN 0.88, TypeScript). Sibling of `apps/web-pwa` — same Firebase backend, same data.

## Prerequisites

- node v24 (`.nvmrc` at repo root) + pnpm 12
- JDK 17 + Android SDK (or Android Studio) — `adb` and `gradlew` must work
- Android device or emulator (Pixel AVD works) for running the app
- Copy `.env` and add `.env.local` (gitignored) with real Firebase keys:

  ```
  EXPO_PUBLIC_FIREBASE_API_KEY=...
  EXPO_PUBLIC_FIREBASE_SENDER_ID=...
  EXPO_PUBLIC_FIREBASE_APP_ID=...
  ```

  Missing keys → auth crash at runtime.

## Developing locally

From this directory (`apps/budget-native`):

```bash
pnpm install          # first time
pnpm android          # build + install debug variant on device/emulator, start Metro
pnpm start            # just start Metro (if APK already installed)
```

- Metro must be running with the app installed for the debug build — the debug APK loads JS from Metro, it does not bundle it.
- If Metro port 8081 is taken by another session, use `pnpm start -- --port 8082`; note the app is built against 8081 by default.
- `tsc` (no script — run `npx tsc --noEmit`) for type checks; no tests exist.
- Runtime Firebase creds must match the ones in the repo-root web-pwa env, else login fails.

## The `android/` folder

`android/` is a **gitignored prebuild artifact** — not in the repo. It is regenerated from `app.json` + plugins:

```bash
pnpm expo prebuild    # regenerate android/
```

Hand-edits inside `android/` (e.g. the dark `Theme.AppCompat.NoActionBar` fix in `android/app/src/main/res/values/styles.xml` for the themed pickers) are **lost on the next prebuild**. Prefer config plugins in `app.json` where possible; re-apply manual edits after regenerating.

## Building a release APK (local)

```bash
pnpm build:apk
```

Runs `./gradlew assembleRelease` inside `android/` — a full clean release build (~6 min cold). Output:

```
android/app/build/outputs/apk/release/app-release.apk
```

Notes:

- No device needed; JS bundle is baked into the APK; installable standalone (`adb install -r <apk>`).
- Signed with the **debug keystore** (Expo default) — fine for sideloading/testing, **not acceptable for Play Store** (see below).
- If `android/` does not exist (fresh clone), run `pnpm expo prebuild` first.
- Don't add `clean`: on a fresh prebuild it wipes `react-native-worklets`' generated prefab headers before CMake can regenerate them → "Imported target react-native-worklets::worklets includes non-existent path" and a 3-second failure. Plain `assembleRelease` regenerates everything needed.

## Installing the APK on a real device (adb)

```bash
adb devices -l          # list connected devices
adb install -r android/app/build/outputs/apk/release/app-release.apk
```

- When you first plug the device in via USB, it shows up as `unauthorized`. On the phone, tap **Allow** on the "Allow USB debugging?" prompt (enable Developer options → USB debugging first). If no prompt appears, run `adb kill-server && adb start-server` and replug.
- `-r` reinstalls over an existing version keeping data; add `-d` to allow version downgrade if the installed build has a higher `versionCode`.
- Multiple devices: pick one with `-s <serial>` (first column from `adb devices -l`), e.g. `adb -s ABC123XYZ install -r <apk>`. Without it, adb errors with "more than one device". `-e` targets the only emulator, `-t` the only USB device.
- Wireless (USB-free, same Wi-Fi): pair once with `adb pair <phone-ip>:<port>` (code shown under Developer options → Wireless debugging), then `adb connect <phone-ip>:<port>` and install as above.
- The release APK is standalone (JS bundled) — no Metro needed after install.

## EAS build (local) — `build:apk:eas`

```bash
pnpm build:apk:eas
```

Runs `eas-cli build --platform android --profile production-local --local --clear-cache`. Same machine, but the build runs through EAS's build pipeline instead of raw gradle.

- Requires `eas login` (free Expo account) even for `--local` builds.
- `--clear-cache` wipes all build caches → full cold build every time (~7+ min). Remove the flag for faster iteration.
- `production-local` profile (in `eas.json`) → APK, `distribution: internal`, `autoIncrement: true` bumps `versionCode` each build.
- Output APK is dropped in the project root (not `android/app/build/...`).
- Not currently used — `pnpm build:apk` covers local needs. EAS becomes relevant for Play Store release (cloud builds, iOS, real signing).

## Play Store release checklist

What's missing today vs. the sideload APK:

1. **Real signing key.** The release APK is signed with the debug keystore. Play requires a stable upload key: generate a keystore, configure `signingConfig` for the release build type (or let EAS manage credentials with `eas credentials`).
2. **AAB instead of APK.** Play Store accepts Android App Bundles. `pnpm build:apk:eas` builds an APK via the `production-local` profile; add a profile with `"buildType": "app-bundle"` (or use the existing `production` profile, which defaults to AAB) and build with `eas build --platform android --profile production`.
3. **versionCode / versionName.** `autoIncrement` in EAS handles versionCode; check `version` in `app.json` for the store listing.
4. **Package name** is `com.magicmedia.budget` (`app.json` → `android.package`) — permanent once published, choose carefully.
5. **Store assets**: app name/icon/splash already set; need feature graphic, screenshots, privacy policy (Firebase Auth/Firestore data collection → declare in Play Console data safety form).
6. **App signing**: first AAB upload enrolls Play App Signing — Google re-signs with the app key; keep the upload key safe or use EAS-managed credentials.
