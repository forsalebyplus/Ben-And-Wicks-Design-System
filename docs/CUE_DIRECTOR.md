# Production Cue Director — v1.16 candidate

Game-independent presentation clock. **A screen should be produced, not merely rendered.** The application owns authoritative events, timing, artwork, data and routing. The controller does not replace existing screen builds.

Four profiles: utility (instant decorative motion, optional cues off), polished (subtle builds), broadcast (normal cue timing), showtime (extended motion/stagger). Application/screen overrides adjust motion, stagger, lighting, audio, haptics. Cue-level clock:'absolute' preserves start timing; essential presentation content is always absolute. Sound and haptic user opt-outs win. Reduced motion removes decorative visual duration and stagger. Do not gate required interactions or game state on this scheduler.

```js
import {createCueDirector} from './web/cue-director.js';
const director=createCueDirector({adapters:{
 motion:{render:(cue,{progress})=>applyPose(cue,progress)},
 lighting:{render:(cue,{progress})=>applyLighting(cue,progress)},
 audio:{fire:cue=>{const h=audio.play(cue.assetId,cue.audio);return ()=>audio.stop(h)}},
 haptics:{fire:cue=>optionalDeviceFeedback(cue)},
 content:{fire:cue=>presentContent(cue)}
}});
await director.play({id:'presentation-2',profile:'broadcast',
 prepare:async({signal})=>prepareCriticalAssets(signal),
 cues:[{id:'title',track:'motion',kind:'continuous',at:0,duration:450},
 {id:'accent',track:'audio',kind:'event',at:250,assetId:'approved-stinger'}]});
```

Readiness deadline and AbortSignal gate play. New take cancels old; caller cleans abandoned resources. Continuous adapters are idempotent normalized progress, one-shot edges fire once per take. Decorative events late beyond maxLateMs are skipped. Finish applies final poses and essential presentation events but skips decorative audio and haptics. Cancel and completion call registered synchronous cleanup callbacks; long-running beds must be externally owned. Pause/resume freezes the presentation clock, and calls optional adapters. Actual audio pause/resume is not implemented in the prior sonic adapter. Adapter errors are reported; other tracks continue. Pure sampleCues never fires events. No sample-accurate sync, native adapter, network clock, persistent event deduplication, actual haptic playback or automatic integration with earlier engines. Browser and device validation pending. Studio audio/haptics are logs only. No MTR code or artwork is changed.

Run node tools/test_cue_director.mjs for fake-clock tests. Production adapters must also handle reduced-motion changes, background/resume, audio interruption, user permissions, accessibility and cleanup. The studio cancels and restores its final visual on profile/preference changes.
