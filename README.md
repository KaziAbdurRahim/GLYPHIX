# GLYPHIX

**Your Images. Infinite Expressions.**  
Created by [Kazi Abdur Rahim](https://kaziabdurrahim.com/).

Glyphix is a local-first creative image transformation studio. One shared Next.js/React/TypeScript/Tailwind frontend targets web, PWA and Capacitor Android/iOS. No backend or image upload endpoint is required.

## Run on Windows (Node 22 or 24)

```powershell
npm install
npm run test
npm run typecheck
npm run dev
```

Open http://localhost:3000. Start with the original procedural mountain demo or select a photo. For production, copy .env.example to .env.local and set NEXT_PUBLIC_GLYPHIX_URL to the actual deployed HTTPS origin; then run npm run build. Serve the static out folder via an HTTPS static host, e.g. Vercel's Next.js preset with output directory out. Use a root-domain deployment. The service worker is registered only on production web builds. Install through the browser's install menu or on iOS through Share > Add to Home Screen.

## Android

Install Android Studio and SDK, with JDK 21 recommended for Capacitor 7. Then:

```powershell
npm run build
npx cap add android
npm run native:assets
npm run native:android
npx cap open android
```

Build/run on an emulator or physical device. Test photo library access, back button, Documents save and native share. For Android 10 and older, storage permissions may be needed for Documents; consult Capacitor Filesystem guidance. Android 11+ scoped storage typically restricts the app to its own created documents. Share sheet can send artwork to a gallery/files app. The app does not promise direct gallery insertion.

## iOS (requires macOS + Xcode)

```sh
npm install
npm run build
npx cap add ios
npm run native:assets
npm run native:ios
npx cap open ios
```

Add the usage strings NSPhotoLibraryUsageDescription, NSPhotoLibraryAddUsageDescription, NSCameraUsageDescription in ios/App/App/Info.plist. Set UIFileSharingEnabled and LSSupportsOpeningDocumentsInPlace to YES to expose saved Documents via Files. Set signing team and bundle identifier in Xcode, and support portrait and landscape orientations. Review the Capacitor Filesystem privacy manifest requirements (PrivacyInfo.xcprivacy, file timestamp reason C617.1) and add to the target if required. Build on a device before distribution.

## Features

- Seven renderers: ASCII, multilingual (Latin, Bangla, Arabic, Greek, Japanese, Korean, Devanagari or custom Unicode), symbols, dots, halftone, circuit, pixel.
- Static and five motion effects: wave, pulse, rain, glitch and scan.
- Source colors, mono and gradient palettes, custom ink/accent/background, five presets.
- Contrast, brightness, opacity, density, inversion, edge boost, gap, rotation, resize and scale.
- Original toggle, full screen, drag/drop and local photo picker; mobile sticky export bar, bottom-sheet export/About, haptic feedback.
- PNG/JPEG/WebP, SVG vector, TXT for character modes, animated GIF, video WebM/MP4 depending device. GIF capped at 720 px and video capped at 1280 px; still image exports capped at 24 megapixels. PNG/JPEG/WebP/SVG/TXT export the zero-time frame. Saving writes a uniquely named file.
- Native file sharing and Documents saving on Capacitor, browser download and Web Share when supported. Sharing public application URL requires configured real HTTPS URL. Clipboard fallback for app sharing.
- Offline static app shell including JS, styles and worker assets; user image blobs are never inserted into the service-worker cache. No backend, analytics or upload.
- Creator link opens external browser; web links use noopener noreferrer.

## Architecture

app/ — Next.js static layout, metadata and design tokens  
components/Studio.tsx — React state, responsive workspace, interactions  
lib/model.ts — settings, palette, tone and animation math  
lib/render.ts — sample-to-canvas and vector/text export  
lib/sample.worker.ts — off-main-thread downsampling; synchronous fallback  
lib/export.ts — platform-neutral file encoding  
lib/native.ts — Capacitor bridge, native share/storage, browser and haptics  
scripts/build-sw.mjs — build-time hashed cache generation  
resources/ — source PNG assets for capacitor-assets  
public/ — web brand assets, manifest

## Verification status

The original earlier master prompt was not available in the workspace or Library search; this implementation covers the requirements provided in the current specification. Seven Node tests passed (model, renderer and service-worker generation). Standalone model/render/worker/export TypeScript checking passed and all application TS/TSX source transpiled without syntax errors. Dependency registry unavailable during generation, so full Next.js dependency-aware typecheck/build, PWA browser QA and native device QA must be run after installing dependencies. Android/iOS platform projects are generated with cap add, not included as prebuilt binaries. App is not yet publicly deployed. Run the acceptance checklist in MASTER_SPEC.md before release. iOS needs macOS/Xcode.

## License

This project is licensed under the **MIT License**.

Copyright (c) 2026 Kazi Abdur Rahim.

Permission is granted to use, copy, modify, merge, publish, distribute, sublicense, and sell copies of this software, provided that the original copyright notice and license terms are included.

The software is provided "AS IS", without warranty of any kind, express or implied.

For the complete license terms, see the LICENSE file.

---

**GLYPHIX — Your Images. Infinite Expressions.**

Created by [Kazi Abdur Rahim](https://kaziabdurrahim.com/).
