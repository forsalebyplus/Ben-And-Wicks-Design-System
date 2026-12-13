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
