# Incremental migration guide

1. Pin the reviewed library commit and create a target-app branch. Capture original screenshots, interaction traces and test baselines; inventory existing artwork and audio permissions. Do not move private assets to this repository.
2. Resolve application theme with per-screen and per-component overrides; use user preferences last. Start with isolated developer routes and one noncritical component. Keep existing behavior and exact game-owned layout.
3. Adopt the approved mechanical button only where visual direction is approved. Generate native asset layers if using native/MechanicalButton.tsx; inspect scaling and focus. Do not swap proprietary art for procedural candidates automatically.
4. Migrate forms and data components with stable IDs, controlled state and explicit units. Do not let a display decide score, rank, wallet balance or validation authority.
5. Introduce screen readiness and persistent regions around existing choreography. Preload required assets, use cooperative cancellation and cache leases, maintain current screen on failure. Use cue-sheet profiles for presentation only; avoid replays on reconnect.
6. Wire actual sound and haptic drivers with consent/capability, separate buses and interruption policies. No forced audio on mount. Private assets stay in target app; retain provenance.
7. Verify per-platform behavior with device testing, accessibility, remote focus, slow data, cancellation, memory and background recovery. Roll back a change if baseline regresses.
8. Record source pin, migration matrix, test results and remaining exceptions. Do not mark candidate as production-ready unless required gates pass and owner approves.

## v1.29 — skeleton motion and neutral button faces

Both defaults remain unchanged: the skeleton uses Pulse and the button uses gold/gold momentary. Existing calls and `setLoading()` continue to work. The experience site should remove its local skeleton visual implementation, map Shimmer → `shimmer`, Original pulse → `pulse`, Still → `still`, and use the canonical factory and CSS:
```js
const skeleton = createLoadingState({animation:'pulse'});
skeleton.update({animation:choice, motion:theme.motion});
```
Use the resolved boolean Core motion preference, or inherit the scoped Core motion attribute. On unmount call `skeleton.destroy()` before removing its element. Do not recreate on mere preference changes. No local CSS keyframes or geometry overrides are needed.

Add `white` and `black` to button selectors and pass the existing `face` option (or Core `buttonFace`); do not override cap gradients. Use the original five bezel IDs. For native, regenerate the transparent layers with `python tools/render_assets.py`, then compile and visually verify in the consuming app. The native skeleton is not implemented. Review/pin the canonical candidate and run real browser, accessibility, and native tests before publishing the experience site.

## v1.30 mechanical button shape
No migration required. Existing web and vector-native buttons preserve their previous default radii and behavior. Set `shape:'bubble'` per control or `--bw-button-bubble:1` on a web game scope for the speech-bubble geometry; explicit pill overrides scope. The new native option is in `@benandwicks/native`, not the older image-based prototype. See [shape API](INTEGRATION.md#mechanical-button-shape-v130).
