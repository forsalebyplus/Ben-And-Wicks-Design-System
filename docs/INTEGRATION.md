# Mechanical control integration

## Design intent
The fixed metallic bezel and recessed well must never move. Only the cap and live label depress. Gold/gold momentary is the approved V4 baseline; material variants extend it rather than replace it.

## States and motion
Momentary activates on release. Latch uses a controlled selected state and remains recessed on release and focus loss. Switch uses a knob and accessible checked state. Loading and disabled suppress activation. Preview states are visual testing controls only. Press: 1.5px down, scaleX .985, scaleY .90, brightness .75, 70ms. Release: 145ms. Halo opacity .12–.38 and face .08–.56 over 8.2s. Latched glow is steady. No traveling streak. Reduced motion stops cyclic motion.

## Integration
Start with the shared MTR Join the Room action on a feature branch. Preserve callbacks, haptics, focus routing and accessibility. Generate native assets before copying the native directory. Do not rebase or modify Poker/Euchre or unrelated gameplay. Use controlled selection and loading for async settings; only commit selection when the authoritative operation succeeds. Verify text scaling, focus, physical TV remotes, touch, keyboard, reduced motion and screen-reader semantics.

## Acceptance
Check fixed outer bounds on press, independent cap movement, release, latch persistence, switch semantics, all 35 material combinations, loading/disabled prevention, native reduced motion and frame pacing. Compare actual native devices against the browser master at 430×70, then test narrow and wide controls. Native asset stretching and the switch knob are candidates for further visual parity refinement.

## Governance
Version tokens and source together; regenerate native layers when CSS changes. Keep reference art separate from production assets. Use pinned commits and reviewed release versions. Do not add secrets or private data.

## Face palette (v1.29 additive)

| Public face ID | Material |
|---|---|
| gold | Approved gold enamel (default) |
| emerald | Green enamel |
| ruby | Red enamel |
| sapphire | Blue enamel |
| violet | Purple enamel |
| white | Porcelain-white enamel, metallic highlights, cool-white illumination, dark label |
| black | Piano-black enamel, graphite highlights, subtle cool halo, ivory label |

All seven work independently with all five bezel IDs: `gold`, `rose`, `chrome`, `bronze`, `nickel` (35 combinations). The original five face treatments, shared geometry and JS are preserved. White and black have dedicated gradient, highlight, shadow, light, halo, and label variables; their disabled and two-tone focus treatments keep them distinct without changing the cap or bezel dimensions. All switches retain the same warm recessed OFF well regardless of face, a deliberate existing interaction convention; the chosen face is visible when ON. Momentary and latch use the selected material in all states.

The mechanical button has seven faces, whereas the answer plate/calendar shared enamel family has nine (also burgundy and graphite); the circular buzzer has its existing five. These are intentional material families, not interchangeable palettes. LED optical colors and bezel metals are separate. The canonical tokens, schema, Core buttonFace, component registry and lab all agree on the seven-face mechanical button palette.

```js
const button = createButton({label:'Continue', face:'white', bezel:'nickel', mode:'momentary'});
button.update({face:'black', bezel:'chrome'});
```

Open the "White & black material review" in index.html, and select each state to compare both faces across five bezels. `node tools/test_button_palette.mjs` checks baseline integrity, token/material stops and actual factory state transitions; `BUTTON_QA_DIR=/tmp/bw-neutral-audit python tools/test_button_neutrals.py` runs the real-browser 100-sample matrix and captures screenshots (requires installed Playwright Chromium). Native face types and asset mapping are updated, but regenerate 33 PNG layers and compile/device-test before adopting either new face on native. No native visual parity is asserted.

## Mechanical button shape (v1.30)

```js
const button = createButton({label:'Ready', shape:'bubble', face:'violet', bezel:'nickel'});
button.update({shape:'pill'});      // explicitly keep legacy shape
button.update({shape:undefined});   // inherit game scope again
// button.destroy() when permanently removing a factory-created button.
```

```css
.group-therapy {
  --bw-button-bubble: 1;  /* 0 = pill (default), 1 = bubble */
  --bw-button-height: 56px;
}
```

- `createButton` sets `data-shape="pill"` or `data-shape="bubble"` for explicit options. Omitted/invalid shape leaves the attribute absent so it inherits the scope; without a scope it is pill. Explicit shape always wins.
- The single resolved radius `--bw-button-radius` is used by the bezel, halo, well (minus 7px), cap (minus 9px), and neutral focus edge (plus 8px). Inner radii clamp to zero. The knob and loading spinner remain circular independent controls.
- Bubble uses **0.26 × actual border-box height**, not width; the generated ratio comes from `core/tokens.json → geometry.button.shape`. 56px → 14.56px; 70px → 18.2px; 100px → 26px. The legacy source actually used 25/18/16px (33px neutral focus edge), not a 50% pill at every height. Pill preserves these exact values on web, including when height was externally overridden.
- Use `--bw-button-height` for CSS-only markup (minimum 48px) and responsive sizing; the factory additionally measures real height via ResizeObserver, including explicit CSS height overrides. For a manually authored button, use the height token instead of overriding height directly. Dispose permanently removed factory buttons using `destroy()`.
- All seven faces, all five bezels, existing momentary/latch/switch mechanics, labels, disabled/loading, keyboard focus and reduced-motion behavior are preserved. Rounded glow follows the bezel. No changes to LED, flipboard or answer panel.

The canonical vector native package exposes the same option via both JSX and `createButton` with measured logical height. Generate tokens with `node tools/generate_core.mjs`, `node tools/generate_native_tokens.mjs`, `npm run generate:native`; all `--check` paths enforce the source-of-truth contract.

Review: `BUTTON_SHAPE_QA_DIR=reference/button-shapes python tools/test_button_shapes.py` runs the real-browser matrix and captures 56/100px comparisons of gold/gold, violet/nickel, white/chrome across rest, pressed, disabled, latch-selected, focused and loading states. Native device visuals/remote behavior still require Apple simulator and hardware sign-off.

Verified Chromium snapshots: [56px](../reference/button-shapes/button-shapes-56.png) · [100px](../reference/button-shapes/button-shapes-100.png). [Successful QA run](https://github.com/forsalebyplus/Ben-And-Wicks-Design-System/actions/runs/50503468451). At heights greater than 96.15px the computed bubble radius can exceed the legacy fixed 25px web pill; this is intentional adherence to the requested ratio and exact backward compatibility.
