# Review evidence — browser adapter only
These captures render the unchanged web kit above the actual native React components (via React Native Web and react-native-svg's web implementation). They are **not Apple simulator/device screenshots**, nor evidence of native tvOS performance or focus. Both 1920×1080 and 3840×2160 captures were taken at 1920×1080 logical viewport with pixel ratios 1 and 2, OS reduced motion enabled. Native default glow is off.
 
- [1080p comparison](comparison-1080p.webp)
- [4K comparison](comparison-4k.webp)
 
## Reproduce on a workstation
Install the package dev dependencies in the repository root (`npm install --legacy-peer-deps`). Use a separate temporary npm project for web-only review dependencies:
 
```sh
mkdir -p /tmp/bw-native-preview
cd /tmp/bw-native-preview
npm init -y
npm install vite@8.4.4 react@19.3.0 react-dom@19.3.0 react-native-web@0.21.4 @fontsource/barlow @fontsource/barlow-semi-condensed
# from the repository root:
BW_REVIEW_NODE_MODULES=/tmp/bw-native-preview/node_modules /tmp/bw-native-preview/node_modules/.bin/vite --config packages/native/review/vite.config.mjs
# in another shell:
python -m pip install playwright Pillow
python -m playwright install chromium
python packages/native/review/check_browser.py
```
Optional CHROMIUM_PATH selects a locally installed Chromium binary. The review aliases are solely for browser testing, not the native package. Tests assert visual layout bounds, native adapter accessible names, rendered SVGs, reveal/conceal and latch selection, disabled and loading behavior, and no page errors. Test device focus/Siri Remote, true native motion, VoiceOver, iOS/tvOS builds, font registration and 10-foot readability separately using the example on Xcode. No Apple targets ran here.
