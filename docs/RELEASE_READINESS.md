# Release readiness — v1.26.0-rc.1 checkpoint

This is a release-candidate **engineering checkpoint**, not a validated production release. No Git tag or published package is asserted. See release-readiness.json for machine-readable gates.

## What was added
- v1.21: web completion collection (navigation, sheet/fullscreen overlay, help/context disclosure, skeleton, horizontal fader, expandable list, directional focus, responsive/safe-area styles).
- v1.22: capability-aware opt-in haptic adapter, asset cache leases, persistent region manager, sensory adapters and visibility interruption policy.
- v1.23: visual cue sheet editor with clip drag, numeric timing, add/remove, JSON import/export and silent audition.
- v1.24: native theme and initial component library, Expo sample source, prepared-screen and build primitives, injected haptics.
- v1.25: centralized catalog expanded; component reference pages and selected isolated module previews with editable props.
- RC: persistent Claude contract, implementation brief, migration guide, readiness manifest, test runner.

## Evidence
Pure checks executed in the connector's JS runtime: exact source parsing for new web modules/demos, directional choice, cue sheet move/export, asset cache deduplication/lease protection/eviction, haptic opt-in. Prior core, advanced form and cue director deterministic checks also passed. Browser regression scripts exist; full browser suite and native builds have not been executed in this environment. Do not infer those results. Native components are source candidates, many are approximations and remaining native parity is substantial. No sample-accurate sound sync. Isolated examples are candidates until verified. No changes to existing private application repos. No hosted Pages deployment verified.

## Exit gates
- Run generator checks, pure tests and entire browser regression suite; record failures and fix. Add browser tests for new completion/sequencer/reference paths and test all states/props.
- Compile native source in consuming Expo versions, test iOS/Android/iPad/tvOS and remote navigation, screen reader, reduced motion, audio session and real hardware haptics.
- Finish native parity: see docs/NATIVE.md. Complete older per-component example audit and core migration with screenshots. Complete production sequencer advanced editing and actual sound audition where required.
- Verify device performance, accessibility/contrast, rapid updates, asset memory bounds, timing and interruptions. Ensure user preferences are respected. Validate all art/font/audio rights, packaging and license selection.
- Obtain owner visual/behavioral sign-off. Pin immutable commit/tag only after gate review. No production integration or release declaration until approval.

RC verification: approved button CSS blob 240e9c594e090ee162bafe2d5260d0a95d274695 and JS blob d8460a513d5c7ed7855796b11bd78b7788fc5dad are unchanged. The reference catalog contains 63 entries, 43 isolated candidate examples, 20 collection-level references. This is not a count of validated components. All indexed file paths were checked against the repository tree.

## v1.27 selection candidate
Six new first-class form APIs, 24 studio entries, 69 references, 49 isolated candidates. Existing approved button unchanged. New selection controls require browser and native device validation. Broader form completion remains open; see SELECTION.md.

## v1.27.1 rotary origin candidate
Center-origin mixer pan, explicit origin arc/track, detent and reset implemented. Pure geometry tests passed in isolated JS; full browser, touch and native validation still pending. Existing button files unchanged.

Synthetic DOM checks of the new rotary passed: exact signed values and spoken labels, Delete, pointer snap, mouse/touch reset, duplicate suppression, mixer center origins and legacy appearance path. This is not browser or device testing.

## v1.28 date pickers checkpoint

The canonical mechanical date and date-range web candidates have been added, with the previous inline calendar, native-field range, time picker and approved button left intact. Pure civil-date checks and synthetic DOM event checks passed. Actual Chromium acceptance tests are provided, but local Chromium executable was unavailable. Native parity and real assistive-technology/device validation remain blocked. This is not an approved production release.


## v1.29 skeleton & neutral faces

The original approved CSS blob (240e9c594e090ee162bafe2d5260d0a95d274695) is now an exact prefix of the canonical CSS, with only additive white/black rules; JS blob d8460a513d5c7ed7855796b11bd78b7788fc5dad remains exact. Static material contrast and synthetic DOM checks cover the new faces across every bezel and original button mode, and the skeleton option, teardown, motion and status contracts. A real-browser matrix (100 state/face/bezel samples) and skeleton CSS acceptance script are provided, but Chromium was unavailable locally. Native assets have not been regenerated, native source has not been compiled, and device/AT testing remains outstanding. The candidate is not a production release.

## v1.30.0-rc.2 mechanical button shape
The original master radii are preserved when no shape is requested; the exact historical blob check now normalizes only the intentional shape wiring. All other canonical button CSS and JS are checked against the previous snapshot. Pure RC, native model and native TypeScript checks pass. GitHub Actions Chromium [run 50503468451](https://github.com/forsalebyplus/Ben-And-Wicks-Design-System/actions/runs/50503468451) passed the new 980-sample matrix and interactive checks. Actual screenshots are checked into reference/button-shapes; this is focused shape QA, not the entire browser regression suite. Native Apple device/AT validation remains pending. This can be tagged as an evaluation prerelease only.
