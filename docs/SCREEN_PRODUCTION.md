# Screen production — v1.15 candidate

**A screen should be produced, not merely rendered.** Preload and prepare before leaving the current composition, take a ready scene, independently choreograph elements on and off, and release the old scene only when the new one is established. No game-stage assumptions. Apply to mobile, TV, tablet, web, settings, music and game interfaces. Routine navigation may be instant or subtle; theatrical builds are opt-in.

```js
import {createScreenDirector} from './web/screen-production.js';
const director=createScreenDirector({mount:screenDeck,initial:currentScreen});
const result=await director.take({
 id:'round-2',
 prepare:async({signal})=>{
   const data=await loadGameView({signal});
   // Resolve required fonts, video readiness, sound/asset loading and layout inputs here.
   return makeDetachedScreen(data);
 },
 transition:{dissolveMs:320,enterMs:420,exitMs:240,staggerMs:85}
});
```

Use dedicated wrappers with data-bw-build=fade|rise|drop|left|right|scale. Optional data-bw-exit, data-bw-duration, data-bw-delay, data-bw-exit-duration, data-bw-exit-delay. Transform and opacity are animated on wrappers, so preserve inner game-owned transforms/art. Outgoing order defaults to reverse, incoming order follows DOM. Layer dissolve overlaps both scenes. Existing composition remains mounted during preparation, including failures. Detached image decode is awaited; other media, data, fonts, native layout measurement, critical/optional assets and cache policy must be provided by caller. Preparation can be superseded or time out; once take starts, complete it, then take only newest queued request. Cancellation requires caller to honor signal and clean up abandoned work. No hidden stale scene event handling: incoming is inert until commit and outgoing becomes inert during take. Focus can be handed to data-bw-focus; reduced motion settles animations. Do not delay urgent actionable UI or game clocks for a build. Authoritative game state and timing remain external. Avoid mounting duplicate live subscriptions, audio, timers, input handlers, announcements or repeated cue IDs in prefetched scenes. Game-owned identity is not changed.

Current web candidate uses WAAPI, grid stacking and image decode. It has no native implementation, video first-frame barrier, asset cache/budget, true router integration, persistent keyed shared elements, cross-modal timeline or actual audio/haptic scheduling. Preserve existing native screen builds; add adapters only after audit. Browser/AT/performance tests required. Test on slow devices, memory pressure, rapid navigation, background/resume, timeout, failed decode and reduced motion. No claim of glitch-free rendering on target devices.

Run tools/test_screen_production.py with Playwright Chromium. Test script supplied; execution pending.

Outgoing build animations retain their final hidden pose until the previous layer is released. Use opaque incoming backgrounds or explicitly design overlapping transparency; reserve the deck's layout dimensions to avoid reflow when scene heights differ.
