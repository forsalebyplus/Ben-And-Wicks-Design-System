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

## Origin-aware rotary controls (v1.27.1 candidate)

```js
const pan=createRotary({label:'Pan',origin:'center',detent:true,detentWindow:2});
const send=createRotary({label:'Send',min:0,max:100,value:45,origin:'min',format:v=>v+'%'});
const trim=createRotary({label:'Trim',min:0,max:100,value:50,origin:50,detent:true});
mount.append(pan.element,send.element,trim.element);
pan.setValue(-1); // exact programmatic value, no detent
```

Omitting origin retains legacy native minimum-to-thumb range appearance and unlit knob scale, including original API shape `{element,input,setValue,getValue}` (there was no update method). Explicit origin 'min' opts into the matching illuminated arc/track from the minimum. 'center' is zero, requires a signed range, and maps zero to 12 o'clock even for asymmetric ranges. A numeric origin must lie in range and align with the native step grid; its tick follows the original linear angle. Invalid origins throw rather than silently change neutral. Track fill spans the numeric origin and value; equal values have zero fill. The thumb and origin tick remain visible at zero. Faders retain their existing minimum-oriented level semantics and styling.

Detent defaults on only for origin 'center', window ±2 units, configurable with detent/detentWindow. Pointer drag and native range pointer input snap inside the inclusive window (excluding the actual range endpoints). Keyboard and setValue remain exact stepwise to permit ±1 and avoid trapping arrows at neutral. Native Arrow, Page Up/Down, Home and End behavior unchanged. Delete resets to origin; double-click or double-tap on the dial/range resets explicit-origin controls. Reset emits onChange; ordinary setValue(n) remains silent, setValue(n,true) notifies. All updates including snap/reset are immediate with no animation, including reduced motion. Screen reader value text for all default-format pan controls (including legacy callers) expands C to Centre, n L/R to n left/right; optional formatAccessible(v) overrides it. Visual format unchanged. Custom formats fall back to their displayed text.

Theme via inherited --console-accent or --rotary-fill-color, --rotary-center-tick, --rotary-detent-color, --rotary-track-empty on existing .bw-console or rotary element. Detent width is an interaction option, not CSS. Forced colors falls back to native range rendering. Native candidates include a stepped BWFader but no rotary counterpart yet; port the same geometry, detent, reset, accessibility contract and platform input behavior in future native rotary work. No native compilation/device validation implied. Lab shows actual level and pan side-by-side; signed mixer pans opt in to center.

Run node tools/test_rotary.mjs and python tools/test_production.py. Pure geometry/interaction tests and browser coverage are separate; real touch and AT/device validation pending.

Touch reset retains the first tap across normal pointer-capture release; a synthetic double-tap regression case is provided. Fill paint accounts for native thumb inset; logical percentages remain exposed for geometry checks. Real-device touch and cross-browser visual validation remain pending.

Run node tools/test_rotary_events.mjs for synthetic event wiring. Native browser keyboard behavior is verified only by the supplied browser test, not the synthetic DOM.
