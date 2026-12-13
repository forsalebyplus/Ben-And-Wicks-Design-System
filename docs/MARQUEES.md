# Marquee Studio — v1.7 candidate

The interface should feel engineered, not decorated. This theatrical component uses original vector geometry, restrained satin metal, independent enamel face and individually modeled bulb sockets. It is not a replacement for approved game-specific artwork.

```js
import {createMarquee} from './web/marquee.js';
const sign=createMarquee({
 title:'THE FINAL FIVE', subtitle:'ROUND 03',
 shape:'beveled', border:'bulbs', bezel:'gold', face:'burgundy',
 light:'warm', effect:'steady', brightness:0.75, spacing:24,
 cycleMs:8200, type:'theatrical'
});
mount.append(sign.element);
// Driven by authoritative scene/cue state:
sign.update({effect:'chase', title:'BONUS ROUND'});
sign.update({paused:true});
```

Load web/marquee.css. Five profiles (classic, capsule, beveled, arch, square); five border treatments (individual bulbs, double trim, inlay, plain, steady illuminated edge); five satin metal finishes; nine shared faces; seven lamp colors. Spacing 18–46 SVG units, brightness 0–1 (controls intensity modulation, not power; off is explicit), cycle 5–20 seconds. Bulb effects: off, steady, diffuse breathe, smooth traveling emphasis, alternating soft banks. Default steady; no hard flashes or rapid strobe. Non-bulb borders do not use bulb animations. Edge is steady and turns off when effect=off. Typographic role uses scoped display/broadcast/utility fonts when available; system fallback otherwise. Title and subtitle are real text, not SVG paths. Geometry is 600x200; future portrait and arbitrary-aspect frame variants need text-fit validation.

All decorative SVG is aria-hidden; text is exposed once. Motion can be paused by application/user and honors system reduced-motion. Never make color or light pattern the only indication of a game state. Test contrast at worst-case gradient position and text fit on smallest target; custom face overrides need validation. No audio playback, cue scheduler, native implementation, or formal compliance claim. Integrate with sensory cue registry separately.

## Browser checks
Run `python tools/test_marquee.py` with Playwright Chromium. Verify profile and border changes, off state, pause, text and reduced-motion. Test actual rendering on tvOS, Android, iOS and web before production. GitHub Pages hosting is not verified.

## Showtime presence

`presence:'showtime'` increases frame depth, bulb diameter, glass highlights and diffuse halo. The default remains restrained; the studio selects Showtime to demonstrate the theatrical exception. The marquee may be more expressive than mechanical controls and operator instrumentation. Emphasis comes from physical scale, warm light and contrast, not fast flashing. Existing slow animation limits, explicit off/pause and reduced-motion support remain.

## Rounded profile direction

The visual reference approved 2026-12-13 establishes rounded contours, soft corners and expressive stage lighting. Generic marquee profiles must favor curves, not angular chamfers. Legacy shape identifiers `beveled` and `square` are retained for source compatibility but now render softly rounded and rounded rectangular silhouettes. The arch now uses a rounded crown and corners. Existing product-specific marquee art and logo geometry are not governed by these profile definitions.