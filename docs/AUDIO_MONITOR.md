# Audio monitor — restrained instrumentation reference

The user-approved restrained visual direction is the benchmark, not the earlier exaggerated glossy concept. Satin metal housing, smoked glass, modest contrast, signal-focused illumination. The reusable web module displays caller-supplied data, with no capture, playback, or third-party dependencies.

```js
import {createAudioMonitor} from './web/audio-monitor.js';
const monitor=createAudioMonitor({bezel:'nickel',color:'amber'});
mount.append(monitor.element);
monitor.update({
 leftDb:-12,rightDb:-14,peakLeftDb:-6,peakRightDb:-8,
 waveform:[0,0.2,-0.3,0],spectrum:[.6,.5,.4,.3,.2,.2,.1,.1,.05,.02]
});
```

Load web/audio-monitor.css. Values are dBFS peak amplitude, normalized waveform samples (-1 to 1), and ten normalized spectrum magnitudes (0 to 1). Caller controls measurement window, peak hold, frequency aggregation, and frame cadence. 0 dBFS indicates full scale, not proof of clipping. No calibrated analog VU or actual EQ processing is implemented. The standalone audio-monitor.html uses deterministic simulated data and explicit start/pause; no automatic animation or external network request. This is a maintained implementation of the approved visual direction, not byte-identical to the inline prototype. Test screen reader summaries, contrast, motion preferences and native parity before release.
