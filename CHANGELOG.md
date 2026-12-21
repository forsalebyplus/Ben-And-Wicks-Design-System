# Changelog

## v1.31.0-rc.1 slide confirm candidate — 2026-12-20
- Add deliberate-confirm web and React Native control with shared state machine, existing button materials and shape token, accessible activation, Siri Remote hold, and reduced-motion behavior. Existing controls unchanged.
- Add registry, live lab, integration guide and interaction tests. Apple-device validation remains a gate.

## v1.30.0-rc.2 mechanical button shapes candidate — 2026-12-19
- QA-only follow-up to rc.1: corrected screenshot harness document reset, 980 actual Chromium matrix samples passed, and committed both real screenshot comparisons. Default remains unchanged.

## v1.30.0-rc.1 mechanical button shapes candidate — 2026-12-19
- Opt-in bubble radius at 26% of the rendered height, scoped web CSS opt-in, factory option/data attribute and matching native package option. Default pill unchanged.
- Layers, focus and glow share one outer radius. Existing colors and momentary/latch behavior retained. No LED, split-flap, or answer-panel changes.
- Shared core token, synchronized labs, registry, docs, automated state/size matrix and native model tests. Browser visual and native device review gates remain open.

## v1.29 skeleton motion & neutral faces candidate — 2026-12-17
- Added Shimmer and Still to the canonical loading skeleton; legacy Pulse remains default. In-place updates, Core/OS/explicit motion override, hidden/offscreen pause, teardown and stable live status.
- Added porcelain white and piano black mechanical faces with full material tokens, shared geometry/behavior, all five bezels, independent focus/disabled treatments, refreshed lab, core/native mapping and gallery. The prior CSS is an exact prefix; button JS is unchanged.
- Synchronized registry/catalog, docs, migration and synthetic/real-browser test scripts. Real-browser and native/device validation remain open.

## v1.28 date pickers candidate — 2026-12-16
- Added the approved mechanical single-date and date-range family in web/dates.js and web/dates.css, with independent material, surface, shape, size and color options, selection/range semantics, bounds, disabled dates, keyboard and reduced-motion support.
- Added Date Picker Studio, API registry entries, examples, and pure/synthetic DOM/Chromium acceptance tests. New components do not change the legacy inline calendar, existing native-field range, time picker or canonical button.
- Pure and synthetic event tests passed. Actual Chromium binary unavailable locally, so browser suite, native counterpart and device/AT validation remain open.

## 1.27.1 rotary origin candidate
- Explicit minimum, center and numeric rotary origins with matched track and arc; mixer pans center-origin.
- Pointer-only configurable detent, visible neutral tick, Delete and double-click/tap reset, spoken pan value; legacy omitted-origin appearance preserved.
- Side-by-side level/pan lab, tests and native parity notes.

## 1.27 selection candidate
- Dedicated checkbox, radio, switch, checkbox group, radio group, choice fieldset with custom indicator and material controls.
- Native source candidates and demo route, individual reference entries, documentation and tests.
- Browser/native validation and broader form audit pending.

## 1.26.0-rc.1 checkpoint (blocked for production)
- RC readiness manifest, test runner, CLAUDE.md, implementation brief and migration guide.
- v1.25: component reference browser, isolated examples for selected factories, expanded studio catalog.
- v1.24: native candidate theme, components, prepared-screen and haptic adapters, Expo demo source.
- v1.23: cue sheet editor with clip drag, numeric timing and JSON.
- v1.22: optional haptics, asset leases, persistent regions, sensory adapter bridges.
- v1.21: navigation, overlays, skeleton, horizontal fader, expandable list and layout/focus primitives.
- Full native parity, browser/device validation and release approval remain outstanding.

## 1.20 candidate
- Consolidated core token registry with distinct legacy material families and opt-in semantic defaults.
- Layered theme resolver, user preference precedence, TypeScript contracts, JSON schema, generated token module and scoped bridges.
- Theme Lab uses actual existing components; import/export and production policy inspection. No change to approved button or game artwork.
- 19 studios indexed; pure core checks passed; browser, native and remaining component migration pending.

## 1.19 candidate
- Central Design Studio indexing all 18 existing standalone galleries.
- Live embedded demos, search, collection filter, viewport preview, source inspector, copy, deep links and readiness inventory.
- Catalog references verified; pure filter checks passed; browser/native validation and per-component example audit pending.

## 1.18 candidate
- Seven advanced form components with standalone interactive studio and integration examples.
- Pure date/color/search/order checks and browser test script. Native and device validation pending.

## 1.17 candidate
- Six data presentation components: score, player card, leaderboard, stat, sortable table and bar chart.
- Working data studio with simulated rank updates, empty/reset states, appearance options and six copyable integration examples.
- No game state or ranking logic in reusable components; browser and native testing pending.

## 1.16 candidate
- Game-independent cue director, four profiles, readiness gate, continuous and one-shot cues, pause/resume, cancellation and silent sampling.
- Studio, source, documentation and fake-clock test script; actual platform synchronization pending.

## 1.15 candidate
- Screen production director with detached preparation, image readiness, deadline, latest-request queue, layered dissolve and per-element builds.
- Reduced-motion and focus handoff, failure retention, generic non-stage studio, docs and test script.
- Native readiness adapters, performance and integration validation pending.

## 1.14 candidate
- Game-independent browser audio adapter and local asset audition studio.
- Independent buses, ducking, bounded voices, loop controls, peak/RMS and semantic cue dispatch.
- No game audio published; native and browser validation pending.

## 1.13.1 candidate
- Removed rejected generic curtain effect, controls and preset state from scene studio and shared engine.
- Curtain choreography is optional, game-owned, and outside the shared lighting engine.
- Existing game implementations unchanged.

## 1.13 candidate
- Scene engine with normalized cue state, interpolated cancellable transitions and reduced-motion adapter.
- Generic scene studio with wash, beams, bulbs, curtain and blackout presets; no game art or audio changes.
- Documentation, tokens and browser test script.

## 1.12 candidate
- Original configurable arcade tokens and illustrative stacks.
- Wallet balance, activity history, reward state and achievement components with explicit local simulation.
- Standalone studio, documentation and test script; no real ledger, purchase, transfer or NFC logic.

## 1.11 candidate
- Configurable fader caps (metal, transparent, solid button) and six solid faces.
- Navigation and feedback studio with tabs, confirmation dialogs, action popovers, notifications, progress and three scoped appearances.
- Web sources, docs and test script; browser/native validation pending.

## 1.10 candidate
- Restrained production console with reusable rotary, fader, peak, analog-style VU, segmented switches and mixer components.
- Standalone studio, API docs and browser test script; actual DSP and device validation pending.

## 1.9 candidate
- Independent transparent dashed, outline, bare and solid empty code-card treatments.
- Rounded marquee profile refinement and documented game-owned identity boundary.
- MTR home-screen integration mock visually approved; no game source or art changed.

## 1.8 candidate
- Adaptive 4–8 room-code entry with one extra slot until maximum, paste, contraction and explicit submission contract.
- Showtime marquee option with larger lamps and richer depth, preserving slow motion and reduced-motion support.

## 1.7 candidate
- Configurable marquee profiles, border materials and slow decorative illumination.
- Standalone studio, reusable vector component, tokens, docs and browser test script.
- Approved button and private game projects unchanged; validation pending.

## 1.6 candidate
- Custom date and time pickers, local file drop, photo selection and configurable code cards.
- Split-flap display and full-card motion with shared material tokens.
- Standalone demos and developer contract; validation pending.

## 1.5 candidate
- Canonical restrained audio monitor module and standalone simulation studio.
- Explicit studio inventory, outstanding work and deployment caveats.
- No audio binaries imported; no approved button changes.

## 1.4 candidate
- Form studio and reusable scoped form material styles.
- Inclusive multisensory design contract and proposed semantic audio cue registry.
- No existing private assets imported; audio playback, accessibility verification and native integration pending.

## 1.3 candidate
- Interactive typography profiles on shared button and panel components.
- Opt-in scoped typography styles, semantic role tokens and candidate OFL font manifest.
- Original button and LED geometry unchanged; final typeface selection pending.

## 1.2 candidate — neutral plates
- Added independent porcelain white and piano black answer faces with contrasting type, expanding to 405 combinations. Original defaults preserved.

## 1.2 candidate
- Independent seven-color front/rear plates and five bezels for answer panels.
- Smoked-glass seven-segment LED instruments and configurable standalone gallery.
- Experience Engine design philosophy, integration documentation and browser tests.
- Existing approved button unchanged; native and browser validation pending.

## 1.1 candidate
- Mechanical buzzer and answer panel web references, independent materials and server-owned visual states.
- Standalone interactive studio, integration specification and browser test suite.
- Existing V4 button remains unchanged; native parity and visual approval pending.

## 1.0.0
- Canonical V4-inspired mechanical control, five faces and five bezel finishes.
- Momentary, latch and switch modes, focus, loading and disabled states.
- Standalone lab, native integration candidate, transparent artwork generator and browser tests.
