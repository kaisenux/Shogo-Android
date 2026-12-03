# Unofficial Android client build

This repository contains the build setup for an Android APK based on the mobile client in [shogo-labs/shogo-ai](https://github.com/shogo-labs/shogo-ai), pinned to release tag `v2.7.2`.

## Build an APK

1. Open the **Actions** tab.
2. Select **Build Android APK**.
3. Choose **Run workflow**.
4. When the workflow finishes, open the run and download the `android-debug-apk` artifact.

The workflow checks out the upstream source at the pinned tag, installs the monorepo dependencies, generates the Android project with Expo, and builds a debug APK. No PC or local Android build environment is required.

## Device compatibility

The build requests both `armeabi-v7a` (32-bit ARM) and `arm64-v8a` (64-bit ARM). The workflow checks whether the resulting APK actually contains the 32-bit ARM native libraries. A successful build does not guarantee that every native dependency supports 32-bit devices; check the workflow log before installing on an ARMv7 phone.

## Backend requirement

This is a mobile client, not a complete self-hosted Shogo server. Signing in and using agent features requires a compatible Shogo backend and any required service configuration. The upstream preview profile contains a placeholder API URL, so this build deliberately does not claim to be ready-to-use without backend configuration.

## Upstream source and licenses

- Upstream source: [shogo-labs/shogo-ai](https://github.com/shogo-labs/shogo-ai)
- Source revision: `v2.7.2`
- The upstream `apps/mobile/` client is MIT-licensed. Other upstream directories have separate licenses; consult the upstream `LICENSE`, `NOTICE`, `TRADEMARK.md`, and `docs/LICENSING.md` before copying, modifying, or redistributing additional components.
- This is an unofficial community build and is not affiliated with or endorsed by Shogo Technologies. Shogo names and logos remain subject to the upstream trademark policy.


The APK build workflow is configured under `.github/workflows/build-android.yml`.
