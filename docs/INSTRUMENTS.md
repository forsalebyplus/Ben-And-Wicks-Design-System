# Mechanical instruments and panel materials — v1.2 candidate

## Answer panel
`createAnswerPanel({bezel:'chrome', concealedFace:'sapphire', revealedFace:'emerald', rank:1})`
Five metal finishes (gold, rose, chrome, bronze, nickel), nine plate colors (burgundy, gold, ruby, emerald, sapphire, violet, graphite, white, black), independent front/back: 405 combinations. Gold/burgundy/gold remains the previous default. Text color follows plate color. Porcelain white uses near-black ink; piano black uses pure white ink. Both are separate from graphite and gold, with only subtle surface reflections. The frame never moves; the 520 ms flip and concealment data contract are unchanged. Keep answer text out of the client before authorized reveal.

## LED instrument
```js
import {createLedDisplay} from './web/led.js';
const display = createLedDisplay({
  label:'TIME REMAINING', value:'00:30', cells:4,
  color:'amber', bezel:'nickel', brightness:0.85
});
mount.append(display.element);
// Update from authoritative state:
display.update({value:'00:29'});
```
Load `web/led.css`. No runtime dependencies. Numeric digits, minus, spaces, colon and decimal point; 1–12 digit cells; separators use separate narrow cells. Leading spaces show faint inactive segments, while leading zeroes are caller-controlled. Invalid or overflowing values display dashes plus explicit overflow text, never silently truncate. Power-off shows unlit segments. Six optical colors and five metal treatments; intensity 0.25–1. Use stable formatting for timer updates to preserve geometry and avoid reallocation. No flashing or continuously pulsing digits. Counts and timers are controlled by the game; the demo countdown is local simulation only.

## Native integration
Use the same segment polygons and color tokens for native rendering, with existing react-native-svg or native Views. Native parity, TV distance legibility, Android glow, accessibility, text fit, and performance are release gates. Reuse existing authoritative score/countdown logic; never animate a number beyond its confirmed value. No native replacement shipped in this candidate.

## Verification
Check all face/bezel selectors, fixed frame during flips, hidden-answer data, LED map 0–9, separator layout, overflow, power and keyboard access; reduced-motion mode. Test against original MTR art, six/eight answer layouts and target hardware before rollout.