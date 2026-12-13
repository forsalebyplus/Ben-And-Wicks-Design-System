# Production console — v1.10 candidate

The operator experience is disciplined, not a stage marquee. Black nickel, brushed silver, or soft gold; matte controls, fixed housings, local signal illumination. The initial web console includes reusable rotary controls, faders, segmented switches, peak columns, analog-style meters and bus mixer.

```js
import {createRotary,createFader,createAnalogMeter,createMixer,createSegmentedSwitch} from './web/production.js';
const mixer=createMixer({onChange:state=>applyToAudioEngine(state)});
mount.append(mixer.element);
mixer.updateMeters({music:-15,effects:-24,voice:-8,ambient:-35},-10);
```

Load web/production.css and wrap controls in .bw-console with data-metal=nickel|chrome|gold. The rotary cap moves independently of its scale and housing; pointer vertical drag or native slider is supported. Faders use native range semantics and vertical orientation. Fader minimum defaults to silence, values above it are dB gain. Both emit user changes only. Mute/solo are independent, solo excludes unselected channels, and mute takes precedence. Master gain and stereo/mono selection are caller-owned state; this candidate provides a snapshot, not a real mixer engine. Peak columns receive dBFS from caller; analog meter receives relative VU values, not a calibrated detector. Example simulation uses synthetic amplitudes, equal-power pan and uncorrelated power summation; it is not audio DSP, clipping detection, or true VU integration. No audio playback, file access or mic permission.

Accessibility: labels, native keyboard ranges, visible focus, explicit mute/solo states, reduced motion on needle, no frame-by-frame live region. Native/TV remote operation, contrast, pointer behavior and assistive-technology verification remain release gates. Keep actual playback/mixing in the sensory engine. No private assets or game changes.

Run `python tools/test_production.py` with Playwright Chromium. Test file supplied; execution and full device validation pending.

## Fader cap options

`createFader({capStyle:'metal'|'transparent'|'solid'})` and `fader.setCapStyle(style)` preserve gain and input semantics. `mixer.setCapStyle(style)` updates all strips including master. Solid button faces are selected through `data-cap-face=black|gold|white|ruby|sapphire|emerald` on the console scope; the transparent cap is translucent with a reference line. Existing metal treatment remains default. Browser-native range thumb styling varies by engine; verify actual WebKit/Chromium/Firefox rendering and accessibility before release.
