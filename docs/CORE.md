# Ben&Wicks Core — v1.20 candidate

**Standardize craftsmanship, not identity.** The core is an opt-in theme contract, consolidated token registry and adapter layer. It does not change the approved button, private application assets, game rules, or existing gallery defaults.

## Token architecture

- core/tokens.json holds the shared registry and provenance. The prior button, plate, LED, marquee and typography values are retained in distinct material families; a gold cap, gold plate and satin gold marquee are not interchangeable.
- New semantic finishes, surfaces, spacing, radii, minimum target size and appearance settings are candidate shared defaults, not re-approval of earlier designs. Porcelain means a light input well on a dark panel, not an application-wide light theme.
- web/core-tokens.js is generated with node tools/generate_core.mjs; --check detects drift. The original JSON files and component CSS remain authoritative for legacy implementations until individually migrated and visually validated. At v1.20 the approved button.css and button.js were untouched. At v1.29 the CSS adds only white/black material and state rules after the byte-identical approved prefix; button.js is byte-identical.
- web/core.js resolves app -> screen -> component layers; invalid values and unknown keys are rejected. Explicit user preferences override presentation requests. Pass OS reduced-motion and user preferences into the resolver; the core does not independently subscribe to device state.
- web/core.d.ts provides theme contracts, core/theme.schema.json supports JSON validation. These are not native UI components.
- web/core.css bridges the existing data and advanced-form scopes. Load it after component CSS. The button and LED use their existing public props. Material props are provided for legacy material scopes. Other studios are not migrated in this release. The plate selection is passed to the existing answer-panel component in the lab, with a conceal/reveal demonstration. Layout tokens are published but not automatically applied across every component.
- Production policies map to the prior cue director. Sound, haptic and lighting preferences are supplied to adapters; they do not stop existing audio or vibration automatically. Motion flag applies to core-aware component updates and selected CSS transitions; application must reconcile active timelines on preference change. Essential state and interaction never wait for the production profile.

## Integration

```js
import {resolveTheme,applyTheme,applyDataTheme,applyFormTheme,buttonProps,ledProps,productionOptions} from './web/core.js';
const theme=resolveTheme(
 {bezel:'gold',production:'polished'},
 {appearance:'mechanical'},
 {buttonFace:'emerald'},
 {reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches,sound:false}
);
applyTheme(buttonContainer,theme);
button.update(buttonProps(theme));
led.update(ledProps(theme));
applyDataTheme(dataContainer,theme); // dedicated .bw-data
score.element.dataset.appearance=theme.appearance;
score.update(newScore,{animate:theme.motion});
applyFormTheme(formContainer,theme); // dedicated .bw-advanced
await director.play({...cueSheet,...productionOptions(theme)});
```

The Core Theme Lab (core.html) imports the real components over HTTP. It demonstrates app configuration, a screen override, actual button, LED and answer panel, score and validation field, independent accessibility preferences, JSON import/export and cue policy inspection. Serve the checkout with python -m http.server 8000. The exported JSON contains application configuration only, not transient user preferences or resolved screen overrides. No actual audio or haptics is triggered in the lab. Native integration will consume the same contracts with platform-specific rendering and asset mapping; no claim of React Native parity.

## Validation and migration

Run node tools/generate_core.mjs --check and node tools/test_core.mjs. Browser test: python tools/test_core.py. Preserve unmodified baseline screenshots and legacy token values, migrate one collection at a time, and require device, contrast and assistive technology checks. No global CSS replacement. Existing game code remains unchanged. Public repository visibility is not a license.
