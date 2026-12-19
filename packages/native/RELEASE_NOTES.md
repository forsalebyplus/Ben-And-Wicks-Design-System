# v1.30.0-rc.1 — mechanical button shapes
**Prerelease candidate; default pill is unchanged.** Adds opt-in bubble (26% of actual height) to web and canonical vector React Native button with one shared core JSON ratio. Well/cap, halo and focus follow the outer radius. All existing materials and interaction modes remain available; no LED, split-flap or answer-panel edits. Web scope opt-in: `--bw-button-bubble:1`. See [README](README.md).

Native generator, six model tests and TypeScript check passed. Full Apple simulator/device, remote focus and accessibility remain unverified. Real Chromium QA and screenshot generation are provided in the PR workflow; local Chromium executable is absent and its download is blocked. This is a review candidate, not a production release.

# v1.29.0-native.1 — native parity candidate
Base web snapshot: de679be77c23030ecd370be2a0245c9d56d68897 (v1.29). Web files byte-identical. New installable package @benandwicks/native: vector LED display, split-flap board, answer panel, and momentary/latch mechanical button. Same named factory exports, React element mount boundary; shared visual data generated from existing web CSS and token JSON, Modern font aliases, reduced-motion and native accessibility/focus integration. Scope iOS/iPadOS/tvOS, Expo 58 / React 19.3 / RN TV 0.88.

Candidate tag intended: v1.29.0-native.1. No claim of Apple target compilation, focus performance, simulator/device screenshots, or complete visual parity until reviewed. See README and review/README.md for remaining acceptance gates and explicit differences.

Validation: SDK-matched TypeScript check, deterministic generator, five model tests, existing web regression suite, and two real Chromium comparison captures (native via React Native Web). Apple verification remains a release gate.
