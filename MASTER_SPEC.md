# Glyphix master specification — consolidated current requirements

Application: GLYPHIX. Tagline: “Your Images. Infinite Expressions.” Creator: Kazi Abdur Rahim (https://kaziabdurrahim.com/). Category: Creative Image Transformation & Digital Art Studio.

This is a consolidated implementation specification based on the supplied additional requirements. The earlier original master prompt was not available; compare it with this document when provided and restore any unlisted features before release.

## Architecture and stages
1. Static-export Next.js, React, TypeScript, Tailwind CSS; single codebase. Canvas for raster output; SVG/text export; Web Worker for sampling. All editing is on-device. Any future server features must be separately hosted.
2. Original brand, pixel-to-glyph logo, dark/light design tokens, consistent web, social, mobile icon and splash assets.
3. Mobile-first editing: upload/photo picker, artwork preview, original toggle, full screen, Static/Motion, artistic style, colors, dimensions, advanced effects; download/share bottom bar, scrollable sheet dialogs, safe areas, keyboard and rotation support, haptics.
4. Image processing: ASCII, multilingual/custom letters, Unicode symbols, dots, halftone, PCB circuit traces, pixel art; live preview; wave, pulse, rain, glitch and scan animations; presets and custom colors; contrast, brightness, opacity, inversion, density, gap, edge emphasis, rotation, resizing and export scale.
5. True file exports: PNG, JPEG, WebP, SVG, TXT for characters, GIF animation, WebM/MP4 (device codecs). Browser download and file-sharing fallback; native Documents/cache, share sheets. Share application hyperlink only when deployed URL is verified/configured.
6. Capacitor Android and iOS integration: native splash/status bar, app back handling, photo library via Camera, native Browser, haptics, Filesystem, Share; platform-project generation and native signing/permissions checklist. Native platform binaries require corresponding SDKs.
7. About Glyphix and Meet the Creator: supplied description and tagline, creator attribution/external website, privacy explanation, app sharing; footer links.
8. PWA: valid manifest, static app shell generation and hashed service worker, standalone display, home screen icon, offline after installation. Never cache personal uploaded images.
9. Testing and deployment: test model math; verify build, accessibility, all control paths, platform permission/codec handling and offline behavior; deploy static assets over HTTPS; sign native builds.

## Release acceptance checklist
- [ ] Dependency install, typecheck, npm test and production build.
- [ ] Open local web app on Chrome, Edge, Firefox, Safari.
- [ ] Upload portrait, landscape, tiny, large, transparent and corrupt images; verify errors; rotate phone.
- [ ] Verify seven modes, all alphabet options/custom, palette presets, color controls, density, tone, shape, opacity, edge, spacing, rotation and dimensions.
- [ ] Verify all five motion effects, speed and intensity and static switch.
- [ ] Verify original toggle, fullscreen, theme, reset, demo, keyboard, visible focus and reduced-motion preference.
- [ ] Confirm PNG, JPEG, WebP, SVG, TXT, GIF, video contents and dimensions; unsupported encoders must fail explicitly.
- [ ] Verify browser download/share, clipboard fallback, app URL, creator link and error/cancellation messages.
- [ ] Install PWA, go offline, relaunch and upload/transform/export, check Cache Storage contains only built assets.
- [ ] Android native icons/splash/status/back, picker, Documents save/share, browser launch, rotation, test Android 11+.
- [ ] iOS icons/splash/status/picker/Files save/share/browser, signing, safe areas, keyboard and orientation on physical device.
- [ ] Memory/performance check on a midrange phone; accessibility test including dialog focus and contrast; security/privacy review; publication on public HTTPS host.

