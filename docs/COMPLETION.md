# Completion collections — v1.21–1.23 candidate

## Component completion
Load web/completion.css and use .bw-complete. See completion.html for executable examples. Exports: createNavigation (bottom/top/side, caller-owned route), createOverlay (native modal dialog, sheet/fullscreen, focus restore), createTooltip (focus/click/Escape), createContextActions (disclosure), createLoadingState (skeleton), createHorizontalFader (range input, three caps), createExpandableList (native disclosure), attachDirectionalFocus (geometric arrow focus for web, not tvOS certification), chooseDirectional (pure). CSS responsive grid and safe-area primitives. These are initial web candidates; context disclosure is not an ARIA menu, tooltip is explicit/focus-driven, and complex nested overlays, rich charts and native remote testing remain pending. Use existing components for their established use cases.

## Experience integration
experience.html demonstrates createHapticAdapter (opt-in browser vibration, unsupported is safe), createAssetCache (deduplicated asynchronous acquisition, reference-counted leases, LRU-like eviction of unleased ready entries; byte estimates, soft budget for in-use assets), createSharedRegions (persistent DOM sibling regions), createSensoryAdapters (bind cue director to caller-owned motion/light renderers, Sonic and haptics), attachInterruptionPolicy (cancel on hidden, reconcile on resume). Use a stable asset ID/version, release each lease, dispose cache only after consumers stop. Device vibration is optional and may be unavailable on Apple platforms. No native haptics implementation in web. Audio cleanup on take end stops transient voices; beds live outside the take. No sample-accurate sync, actual DMX, cross-device clock, persistent disk cache or automatic media prefetch; caller provides loaders and authoritative state. Persistent regions must be outside transient screen deck. No game code changed.

```js
const cache=createAssetCache({maxBytes:64*1024*1024});
const lease=await cache.acquire('logo-v1',async({signal})=>loadApprovedAsset(signal));
const adapters=createSensoryAdapters({sonic,haptic,applyMotion,applyLight,present});
const director=createCueDirector({adapters});
const detach=attachInterruptionPolicy({director,sonic,haptic,onResume:reconcile});
await director.play({cues,prepare:prepareCriticalAssets});
lease.release();
```

## Production sequencer
sequencer.html is a working cue-sheet editor with clip dragging, numeric start/duration, add/delete, silent playback/scrub and JSON import/export. Audio and haptic tracks log only. Existing director is used for playback; this is not a sample-accurate audio editor. Initial add uses motion track; advanced track changes/asset IDs are editable via JSON. No resize handles, persistent projects, waveform rendering, real asset audition, undo stack or cross-device sync. Validate imported data; no executable functions imported. App owns actual event mapping.
```js
import {validateSheet,moveCue,exportSheet} from './web/sequencer.js';
const sheet=validateSheet(JSON.parse(json));
const edited=moveCue(sheet,'title',400,600);
await director.play({cues:edited.cues,profile:'broadcast'});
```

## Loading skeleton — v1.29

`createLoadingState({ label, lines, animation, motion, loading })` retains the existing placeholder geometry (1–8 lines), status and `setLoading(boolean)`. Values can be changed in place with `update(partialOptions)`.

| Option | Values | Default |
|---|---|---|
| animation | `'shimmer'`, `'pulse'`, `'still'` (exported in `SKELETON_ANIMATIONS`) | `'pulse'` (unchanged) |
| motion | Boolean; false forces a static placeholder | true |
| loading | Boolean; false hides the placeholder | true |
| label | Accessible loading status | Loading |
| lines | Integer 1–8 | 3 |

Shimmer is a smooth 1.8-second directional sweep using a single transformed CSS pseudo-element per line; Pulse uses the legacy breathing gradient; Still has no animated treatment. Both the OS reduced-motion preference and a Core theme ancestor with `data-bw-core-motion="false"` override any selected animation. Motion false on the skeleton also takes precedence; changing back to true restores the selected treatment only when Core and OS preferences permit it. CSS pauses offscreen and hidden-document animation; an optional IntersectionObserver and visibility listener are detached when no longer needed. No JS frame loop. Call `destroy()` (or its alias `dispose()`) before discarding the component; it stops animation and releases resources, and the caller owns DOM removal.

```js
import {createLoadingState} from './web/completion.js';
const loading = createLoadingState({label:'Loading rooms', lines:3, animation:'shimmer'});
mount.append(loading.element);
loading.update({animation:'pulse'}); // same DOM, legacy original pulse
loading.update({animation:'still'});
loading.update({animation:'shimmer', motion:false}); // static
loading.update({motion:true});
loading.setLoading(false); // existing API
// on teardown:
loading.destroy();
loading.element.remove();
```

Status is exposed via the existing role=status and aria-busy; lines are aria-hidden. Animation changes do not rewrite the status text. Only change the label when the actual loading message changes. The completion lab demonstrates all three options and forced motion-disabled examples. See `tools/test_loading_skeleton.mjs` (synthetic DOM/lifecycle) and `tools/test_loading_skeleton.py` (real browser CSS, motion, visibility, status and geometry).
