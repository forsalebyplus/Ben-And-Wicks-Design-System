# Incremental migration guide

1. Pin the reviewed library commit and create a target-app branch. Capture original screenshots, interaction traces and test baselines; inventory existing artwork and audio permissions. Do not move private assets to this repository.
2. Resolve application theme with per-screen and per-component overrides; use user preferences last. Start with isolated developer routes and one noncritical component. Keep existing behavior and exact game-owned layout.
3. Adopt the approved mechanical button only where visual direction is approved. Generate native asset layers if using native/MechanicalButton.tsx; inspect scaling and focus. Do not swap proprietary art for procedural candidates automatically.
4. Migrate forms and data components with stable IDs, controlled state and explicit units. Do not let a display decide score, rank, wallet balance or validation authority.
5. Introduce screen readiness and persistent regions around existing choreography. Preload required assets, use cooperative cancellation and cache leases, maintain current screen on failure. Use cue-sheet profiles for presentation only; avoid replays on reconnect.
6. Wire actual sound and haptic drivers with consent/capability, separate buses and interruption policies. No forced audio on mount. Private assets stay in target app; retain provenance.
7. Verify per-platform behavior with device testing, accessibility, remote focus, slow data, cancellation, memory and background recovery. Roll back a change if baseline regresses.
8. Record source pin, migration matrix, test results and remaining exceptions. Do not mark candidate as production-ready unless required gates pass and owner approves.
