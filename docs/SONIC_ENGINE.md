# Sonic engine — v1.14 candidate

Game-independent Web Audio adapter. All game-specific sound and music files are supplied by the game; no copyrighted tracks, proprietary recordings, or private asset catalog are included. The user must explicitly enable audio. Default master 50%, independent buses 80%, per-cue gain defaults to -12 dB, plus conservative fixed voice headroom. These are engineering defaults, not calibrated safe listening levels or a true-peak limiter.

```js
import {createSonicEngine,createCueDispatcher} from './web/sonic.js';
const audio=createSonicEngine();
await audio.unlock(); // inside a user gesture
await audio.load('correct', authorizedArrayBuffer);
const cues=createCueDispatcher({
 engine:audio,
 cues:{'answer.correct':{assetId:'correct',audio:{bus:'effects',gainDb:-12},announcement:'Correct answer',haptic:'success'}},
 onVisual:showAccessibleFeedback,
 onHaptic:optionalDeviceAdapter
});
cues.emit('answer.correct',{eventId:authoritativeEventId,payload:{points:28}});
```

Four independently controlled buses music/effects/speech/ambient and master, mute without losing volume, speech-triggered music/ambient ducking, local buffer decoding, loop intervals, exclusive groups, bounded concurrent active voices with priority eviction, fade stop and disposal. Master analyser reports combined digital peak and RMS and time/frequency samples; not true peak/LUFS/calibrated VU. Voice headroom is conservative; worst-case summed signals can still clip, and browser gain does not guarantee listening safety. Ducking considers active unmuted speech sources, not speech detection. Real speech streaming, verified gapless loops, crossfades, interruptions, persistent preferences, stereo metering, real-device audio policies, native adapters and limiter design remain outstanding. Local studio loads files only into memory and previews one at a time. No upload, no mic, no autoplay. Reload frees local assets.

Dispatcher delivers visual and optional haptic hooks independently of sound availability. Bounded session-local event-ID deduplication; caller must filter replay/reconnect events, namespace IDs and enforce durable semantics. No gameplay authority, timeline synchronization or actual haptic device integration. Native/AT validation and browser tests remain release gates.

Private intake tool: measure source metadata/hash/level separately, retain license receipts and approved loop markers. Do not publish a private catalog or binary assets. Game sounds remain game-owned; shared library provides cue contracts and runtime. See SONIC_IDENTITY.md.
