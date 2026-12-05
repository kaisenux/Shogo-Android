# Unofficial Shogo Android ARMv7 standalone build

This repository builds a signed, standalone 32-bit ARM (armeabi-v7a) APK from the mobile client in https://github.com/shogo-labs/shogo-ai, pinned to release tag v2.7.2.

## Build the APK

The GitHub Actions workflow runs automatically when the build workflow or README changes. The CI build skips optional Sentry source-map upload (which requires a private token) and the Android lint-vital analysis task, while still verifying the generated APK signature and ARMv7 native libraries. You can also open the Actions tab, choose Build Android APK, and select Run workflow.

When the run succeeds, open the completed workflow run, find Artifacts, and download `shogo-armv7-standalone-apk`. Install the APK on a compatible 32-bit ARM Android device.

## 32-bit compatibility warning

The build targets only armeabi-v7a and verifies the APK's native libraries and APK signature. Shogo v2.7.2 uses React Native 0.86.3; React Native 0.78 and later do not officially support reliable 32-bit Android production release builds. A successful release build and ABI check do not guarantee that every feature will run correctly on every 32-bit phone.

## Backend

The app is configured for the official Shogo Cloud mobile endpoint at `https://studio.shogo.ai` with the production app environment. The app does not embed a personal API key; sign-in requires a Shogo account and whatever access the official service requires. This is a mobile client, not a self-hosted Shogo backend.

## AI/ML API credential smoke test

This repository is a build wrapper; it downloads the Shogo mobile source during CI. The smoke test below verifies AI/ML API credentials and model availability, but does not replace Shogo Cloud or switch the app's production chat runtime. A real app integration needs a protected server-side proxy; never put the provider key in an Expo `EXPO_PUBLIC_*` variable or inside the APK.

For local testing, copy `.env.example` to `.env`, set `AIMLAPI_API_KEY` in `.env`, then run:

```sh
node --env-file=.env scripts/test-aimlapi.mjs
```

The script first calls `GET /models`, confirms `alibaba/qwen3.7-max` is listed, then sends the `Say hello` chat-completion test. It prints the provider response or the HTTP error body. `.env` is ignored by Git; only the empty `.env.example` template is tracked.

For an automated GitHub Actions test, add a repository Actions secret named `AIMLAPI_API_KEY`. The build workflow runs the same smoke test when that secret is configured. Do not add the key to source files, workflow YAML, build arguments, or APK environment variables.

## Upstream source and licenses

- Upstream source: https://github.com/shogo-labs/shogo-ai
- Source revision: v2.7.2
- The upstream apps/mobile client is MIT-licensed. Other upstream directories have separate licenses; consult the upstream LICENSE, NOTICE, TRADEMARK.md, and docs/LICENSING.md before copying, modifying, or redistributing additional components.
- This is an unofficial community build and is not affiliated with or endorsed by Shogo Technologies. Shogo names and logos remain subject to the upstream trademark policy.
