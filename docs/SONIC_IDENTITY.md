# Sonic identity and cue engine

Audio is part of the design system: original or appropriately licensed stingers, beds, effects, spoken prompts, brand signatures and ambient textures. Each cue has a semantic ID, independent audio bus, optional haptic and visual/accessible equivalent. See sensory-cues.json for a proposed registry (not a mapping to existing MTR files).

Import existing MTR audio privately first. Preserve original files and existing cue IDs/contexts; collect filename, hash, source, license/receipt, authorized distribution scope, duration, loudness, true peak, channels, loop points and voice/transcript where applicable. Never put proprietary or unclear-rights audio into the public repository. Keep private asset packs separate from reusable public code and schema. The owner can supply an archive of existing assets and their license notes; no replacement audio is assumed.

Audio engine requirements: independent music/effects/speech/ambient/master buses, persistent user mute/volume settings, speech ducking, safe gain staging, polyphony and cue priority, cancellable beds, gapless loop testing, interruption handling and user-initiated previews. Route semantic cues from authoritative events without repeating announcements or sounds on reconnect. Haptic capability detection and graceful fallback; no essential information solely in vibration.

Digital metering: separate peak and RMS/average from calibrated VU behavior; label units (dBFS for digital full scale). Waveform is time-domain data; spectrum analyzer is measured frequency magnitude; graphic EQ controls change gain per band and must not be confused with visualization. Include simulated-data studio mode and explicitly distinguish it from actual audio input. A meter needs accessible summarized level, clipping status and no per-frame announcements. No microphone permission or recording without explicit action.

The v1.14 browser candidate provides an initial playback/mixing adapter and local-only audio audition; see [Sonic engine](SONIC_ENGINE.md). No game audio is bundled. Native playback, durable cue semantics, complete orchestration and validation remain pending.

See [Audio monitor](AUDIO_MONITOR.md) for the published restrained visual instrument and simulation. MTR audio is game-owned; private intake stays outside this public repo. Do not publish audio binaries here.
