# Unofficial Shogo Android ARMv7 build

This repository builds a 32-bit ARM (armeabi-v7a) debug APK from the mobile client in https://github.com/shogo-labs/shogo-ai, pinned to release tag v2.7.2.

## Build the APK

The GitHub Actions workflow runs automatically when the build workflow or README changes. You can also open the Actions tab, choose Build Android APK, and select Run workflow.

When the run succeeds, open the completed workflow run, find Artifacts, and download shogo-armv7-debug-apk.

## 32-bit compatibility warning

The build targets only armeabi-v7a and verifies that the APK contains 32-bit ARM native libraries. This is a debug/testing build. Shogo v2.7.2 uses React Native 0.86.3; React Native 0.78 and later do not officially support reliable 32-bit Android production release builds. A successful debug build and ABI check do not guarantee that every feature will run correctly on every 32-bit phone, and this is not a production-ready release.

## Backend requirement

This is a mobile client, not a complete self-hosted Shogo server. Signing in and using agent features requires a compatible Shogo backend and its required service configuration. The upstream preview profile contains a placeholder API URL, so this APK is not ready to use without backend configuration.

## Upstream source and licenses

- Upstream source: https://github.com/shogo-labs/shogo-ai
- Source revision: v2.7.2
- The upstream apps/mobile client is MIT-licensed. Other upstream directories have separate licenses; consult the upstream LICENSE, NOTICE, TRADEMARK.md, and docs/LICENSING.md before copying, modifying, or redistributing additional components.
- This is an unofficial community build and is not affiliated with or endorsed by Shogo Technologies. Shogo names and logos remain subject to the upstream trademark policy.
