# Extended form and flipboard studios — v1.6 candidate

**Preferred date control:** See [Mechanical date picker family](DATE_PICKERS.md). The original inline calendar and time picker remain available unchanged.

The interface should feel engineered, not decorated. These new components share the existing five bezel and nine face treatments via web/materials.css (apply bw-material scope and data-bezel/data-face). No system date/time picker styling is used. File browsing still invokes the operating system by design, as a safe alternative to drag/drop.

```js
import {createCalendar,createTimePicker,createFileDrop,createPhotoSelector,createGameCode} from './web/pickers.js';
const date=createCalendar({value:'2026-12-13',onChange:saveDate});
const time=createTimePicker({value:'19:30',minuteStep:5,onChange:saveTime});
const upload=createFileDrop({accept:'image/*',multiple:true,onChange:previewFiles});
const gallery=createPhotoSelector({items:[{id:'1',src:ownedPhotoUrl,label:'Stage',alt:'Stage view'}],onChange:choosePhoto});
const code=createGameCode({length:6,alphabet:'alphanumeric',placeholder:'none',onChange:(value,complete)=>{ /* validate separately */ }});
```

Load web/materials.css and web/pickers.css. Calendar returns local ISO date (no UTC shift); time returns 24-hour HH:MM. Calendar supports keyboard arrows, Home/End and explicit month/year navigation. This version is inline; min/max, localization, modal focus management and range picking are future work. Time supports step buttons and direct text editing. File picker only selects local File objects, never uploads; enforce security/type/size validation on server too. Photo selection is single-choice with thumbnails and previous/next controls; local file previews use object URLs in the demo. Multi-select and drag-reorder are future work. Game code uses one actual text input with decorative cards (not six focus stops), handles pasted codes, uppercase, editing and filtering; complete means correct length, not a validated room. Empty card styles blank, dash, 0 or A. Accessible selection/caret behavior, touch keyboard, autofill and native implementations require testing.

## Split-flap and full-card

```js
import {createFlipboard,createFlipCard} from './web/flipboards.js';
const clock=createFlipboard({value:'10:05:00',duration:440,label:'Clock'});
clock.update('10:05:01');
const status=createFlipCard({front:'READY',back:'LIVE'});
status.update({reversed:true});
```

Load web/materials.css and web/flipboards.css. Split-flap has independently masked upper/lower glyphs, stationary housing, center hinge, old top folding down and new lower half following; only changed characters animate. Full-card rotates around its vertical axis. Existing answer panel remains horizontal-axis whole plate flip. Reduced-motion bypasses split-flap and disables CSS full-card transition. Rapid updates cancel previous animation and settle to latest caller value; no authoritative clock, score, or code logic inside. Accessible image label changes without a live announcement each second. Time and counters should use stable widths and server-authoritative values where relevant. Do not apply text-dependent animation to passwords or unconfirmed answers. The new effect is inspired by TuneTheRoom's lock-screen interaction, not an extraction or verification of that app's code; TuneTheRoom is unchanged. Native parity, browser and real assistive-technology tests remain release gates.

## Adaptive room-code entry

`createGameCode({adaptive:true,minLength:4,maxLength:8,placeholder:'none',onChange:(value,eligible)=>{ /* enable explicit Join when eligible */ }})`

Starts at four cards; when the current row fills, reveals one additional empty card up to eight. Deletion contracts the row; paste expands it directly. Fixed-length mode is preserved. A 4–8-character value is only length-eligible, never verified as an existing room. Do not auto-submit on the fourth character; provide explicit Join or Enter handling and server-side validation. Placeholder cards are not input values. Touch, keyboard and screen-reader testing remain required.

## Empty-slot treatments

Use `emptyStyle:'dashed'` for transparent dashed outlines inspired by TuneTheRoom, `'outline'` for transparent solid outlines, `'bare'` for no visible empty frame, or `'solid'` (existing default) for full mechanical cards. Independent `placeholder:'none'|'dash'|'zero'|'letter'` controls the glyph. Filled cards always use the selected face and bezel. CSS variables `--code-placeholder-border` and `--code-placeholder-ink` allow game-specific contrast tuning. Empty slots remain visual only and never enter the actual input value. Both fixed and adaptive modes are supported. Verify contrast against the actual stage or background; the bare style retains a visible field label and focus indicator.