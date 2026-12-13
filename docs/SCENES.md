# Scene and lighting engine — v1.13.1 candidate

**Standardize craftsmanship, not identity.** This engine owns cue values and interpolation. Each game supplies its own scenic artwork, arch, curtains, light fixture geometry, logo, layout and accessible game-state presentation. The standalone stage is an original generic demonstration only; not a production template. No existing MTR art is replaced or redistributed.

```js
import {createSceneEngine,createDomSceneAdapter} from './web/scene.js';
const scene=createSceneEngine({render:createDomSceneAdapter(myGameStage)});
scene.preset('intro',{duration:1800});
scene.cue({bulbs:.8},{duration:900});
scene.dispose();
```

The optional DOM adapter supplies CSS custom properties and chase/reduced-motion attributes; the game maps those onto its own elements. Values: wash/beam colors, wash/beam intensity 0–1, beam angle −35 to +35 degrees, bulb intensity 0–1, blackout 0–1, chase Boolean. Presets standby, intro, question, reveal, winner, intermission, blackout are illustrative, not mandatory semantic or game-rule mappings. The controller interpolates from current rendered state, cancels stale frames on a new cue, supports settle and dispose, and honors reduced-motion preference changes. Demo uses smooth slow bulb modulation, not flashes. Blackout is scenery only, never applied to essential text or navigation. Do not depend on lighting or color alone to convey gameplay information. No real DMX, audio playback, beat synchronization, remote cues, event deduplication, or timeline scheduler in this candidate. Future orchestration will attach semantic events and audio/haptic adapters. Native, performance, accessibility and browser validation pending.

Run tools/test_scene.py with Playwright Chromium. Tests supplied, not executed.

## Scope refinement

The generic curtain effect was rejected in visual review and removed from the shared engine and studio. Curtains and any curtain-specific choreography belong entirely to individual games, and are optional. The shared lighting engine remains useful without a stage or curtain. Preserve existing product-owned artwork and motion; do not introduce a generic curtain or force a scene transition. MTR and TuneTheRoom are unchanged.


### MTR curtain presentation — owner clarification

MTR's intended presentation uses static curtain scenery and occasionally dissolves/fades to a fully closed curtain scene. Preserve these game-owned compositions and their existing presentation. Do not infer that an existing sliding Curtain helper in the source is the intended or active screen transition. No shared curtain component, fabric simulation or opening/closing animation is required. Generic crossfade/dissolve and fade-to-black are reusable motion primitives; a dedicated crossfade between arbitrary artwork layers is not yet implemented by the shared lighting controller. Game code determines when to change scenes. Respect reduced-motion preferences and keep essential accessible content independent of decorative scene transitions.
