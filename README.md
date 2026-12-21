# Ben&Wicks Design System

**Mechanical UI • v1.31 slide-confirm candidate (approved default preserved)**

A theatrical, tactile UI library for the Ben&Wicks entertainment platform. Mind The Room is the first consumer. The signature gold control is modeled after a physical illuminated casino button: a fixed metallic bezel, recessed housing, independently moving cap, and slow, feathered light.

![Mechanical button material examples](reference/material-gallery.svg)

**Digital entertainment. Physical craftsmanship.** · [Design philosophy](docs/EXPERIENCE_ENGINE.md)

## Slide to confirm (v1.31 candidate)

Deliberate confirmation for shared iPads, phones, browsers and Apple TV. [Live lab](slide-confirm.html) · [API / integration guide](docs/SLIDE_CONFIRM.md) · [Native package](packages/native/README.md). Drag past 90%, use accessible double activation within three seconds, or hold Siri Remote Select for one second on tvOS. Existing mechanical button defaults are unchanged.

## Mechanical button shapes (v1.30 candidate)

The mechanical button adds an opt-in `shape: 'bubble'` for Group Therapy. Omitted shape preserves the exact existing pill look. See [shape API and scope](docs/INTEGRATION.md#mechanical-button-shape-v130), [native package](packages/native/README.md), and the [button lab](index.html). No LED, split-flap, or answer-panel geometry changes.

## Skeleton motion & neutral faces (v1.29 candidate)

[Component Completion Lab](completion.html) · [Skeleton API](docs/COMPLETION.md) · [Mechanical button lab](index.html) · [Material API](docs/INTEGRATION.md). Smooth Shimmer, original Pulse and Still, changeable in place with both Core and OS motion overrides. White and black enamel faces extend the original five with all five bezels. Existing defaults and geometry are unchanged; browser/native validation is pending. See the [migration note](docs/MIGRATION.md).

## Mechanical Date Picker Studio (v1.28 candidate)

[Date & Date Range Studio](date-pickers.html) · [API, customization and tests](docs/DATE_PICKERS.md). Matched single-date and range controls with tactile navigation, five bevel materials, nine independent selected faces, four field surfaces, independent color overrides, disclosure/inline presentation, accessibility and local ISO date validation. Existing calendar, native-field range, time picker and approved button source are preserved. Pure and synthetic event checks passed; actual Chromium and native validation remain pending.

## Rotary origins (v1.27.1 candidate)

[Production Console](production.html) · [API and tests](docs/PRODUCTION.md). Center-origin pan, matched arc/track, pointer detent and reset; existing callers retain legacy appearance. Browser/device validation pending.

## Selection Controls (v1.27 candidate)

[Selection Controls Studio](selection.html) · [API and examples](docs/SELECTION.md). First-class checkbox, radio, switch, groups and fieldset; configurable interiors, independent colors, material variants, native semantics and native candidates. Existing basic forms preserved. Broader form audit and validation outstanding.

## RC engineering checkpoint — production release blocked

[Release readiness](docs/RELEASE_READINESS.md) · [Claude instructions](CLAUDE.md) · [Implementation handoff](docs/CLAUDE_HANDOFF.md) · [Migration guide](docs/MIGRATION.md). Web completion, sensory/asset lab, visual sequencer, native candidate and individual component reference added. This checkpoint is not a validated production release. Run tools/run_rc.py and target-app native/device tests before adoption.

[Component reference](component-reference.html) · [Native candidate](docs/NATIVE.md) · [Production sequencer](sequencer.html) · [Sensory & Asset Lab](experience.html) · [Component Completion](completion.html).

## Ben&Wicks Core (v1.20 candidate)

[Core Theme Lab](core.html) · [Core specification](docs/CORE.md). Consolidated token registry, strict layered theme contract, generated token module, TypeScript declarations, JSON schema, theme import/export and opt-in adapters for existing controls, LED, data and advanced forms. Legacy visual masters preserved; native rendering and broader migrations pending.

## Central Design Studio (v1.19 candidate)

**[Open the Design Studio](studio.html)** · [Developer guide](docs/STUDIO.md). Search existing live studios, preview viewport widths, inspect source and examples, copy code and view readiness. Serve the checkout over HTTP. GitHub Pages deployment not verified. Collection-level catalog; individual-example and native release audit pending.

## Advanced Forms (v1.18 candidate)

[Advanced Forms Studio](advanced-forms.html) · [Developer examples](docs/ADVANCED_FORMS.md). Autocomplete, multiselect, date ranges, color selection, reorderable lists, async validation and controlled transfer progress. Seven working demos and integration samples. Browser/native validation pending.

## Data Presentation (v1.17 candidate)

[Data Studio](data.html) · [Developer examples](docs/DATA_PRESENTATION.md). Animated scores, player cards, caller-ranked leaderboards, statistics, sortable tables and labeled bar charts. Every component has a working demo and inline integration code. Browser/native validation pending.

## Production Cue Director (v1.16 candidate)

[Cue Director Studio](cue-director.html) · [Developer specification](docs/CUE_DIRECTOR.md). Four production profiles, readiness gate, common presentation clock, continuous and one-shot cues, cancellation and silent timeline sampling. Adapter-based web candidate; actual cross-modal synchronization and device validation pending.

## Screen Production (v1.15 candidate)

[Screen Production Studio](screen-production.html) · [Developer specification](docs/SCREEN_PRODUCTION.md). Off-air preparation, image readiness, independent build-in/out, layered dissolve, failure retention and latest-request queue. Web candidate only; native and cross-modal orchestration pending.

## Sonic Studio (v1.14 candidate)

[Sonic Studio](sonic.html) · [Developer specification](docs/SONIC_ENGINE.md). Web Audio playback adapter, local file audition, independent buses, speech ducking, loop and stop controls, digital signal measurement and session-local semantic event deduplication. No audio files redistributed. Browser/native validation pending.

## Scene & Lighting Studio (v1.13.1 candidate)

[Scene Studio](scenes.html) · [Developer specification](docs/SCENES.md). Independent wash, beams, bulb lighting, blackout and cancellable scene transitions. Game-owned scenery, curtain effects and logos remain untouched. No shared curtain behavior. No audio or real fixture control. Validation pending.

## Wallet & Rewards (v1.12 candidate)

[Arcade Token Studio](wallet.html) · [Developer specification](docs/WALLET.md). Configurable tokens, token stacks, balance, history, reward claim states and achievement progress. Local simulation only; no real transactions or ledger. Browser/native validation pending.

## Navigation & Feedback (v1.11 candidate)

[Navigation Studio](navigation.html) · [Developer specification](docs/NAVIGATION.md). Tabs, confirmation dialogs, action popovers, notifications and progress, with three scoped appearance treatments. Production faders now support metal, transparent and solid button caps. Browser/native validation pending.

## Production Console (v1.10 candidate)

[Production Console Studio](production.html) · [Developer specification](docs/PRODUCTION.md)

Rotary controls, vertical faders, segmented switches, analog-style VU and digital peak indicators, multichannel mute/solo, master and stereo/mono controls. Synthetic signal simulation only; no audio engine or private assets. Browser and native validation pending.

## Game identity and adaptive placeholders (v1.9 candidate)

[Game identity and approved MTR integration direction](docs/GAME_IDENTITY.md). Shared controls complement game-owned logos and scenery. The extended form studio adds transparent dashed, outline, bare and solid empty code-card treatments; generic marquee profiles now favor rounded geometry. Validation pending.

## Adaptive code entry and Showtime marquees (v1.8 candidate)

The [Extended Form Studio](pickers.html) now supports adaptive 4–8 character room-code cards; the [Marquee Studio](marquees.html) adds a richer Showtime presence option. Both retain prior modes. Browser and native validation pending.

## Marquee Studio (v1.7 candidate)

[Marquee Studio](marquees.html) · [Developer specification](docs/MARQUEES.md)

Five frame profiles, five border treatments, nine enamel faces, five satin metals and seven lamp colors. Individual vector bulb sockets with steady, breathing, slow traveling and alternating light, plus explicit off/pause and reduced-motion support. No runtime dependencies or replacement of existing production artwork. Browser and native validation pending.

## Extended forms and flipboards (v1.6 candidate)

[Extended Form Studio](pickers.html) · [Flipboard Studio](flipboards.html) · [Developer specification](docs/PICKERS_AND_FLIPBOARDS.md)

Custom calendar and clock, file drop zone, photo carousel and single-input code cards. Split-flap clocks, scoreboards and alphanumeric boards plus full-card flips. Shared material scope with five bezels and nine faces. Browser, native and accessibility verification remain pending.

## Refined Audio Monitor (v1.5 candidate)

[Audio monitor studio](audio-monitor.html) · [Developer specification](docs/AUDIO_MONITOR.md) · [Studio inventory](docs/STUDIOS.md)

Restrained satin materials, stereo digital peak meters, waveform and ten-band spectrum. Simulation only; the reusable module accepts actual signal measurements from a future audio engine. No audio assets or private game code included. Hosted deployment and browser/native validation remain outstanding.

## Form Studio and sensory design contract (v1.4 candidate)

[Interactive Form Studio](forms.html) · [Form styles](web/forms.css) · [Accessibility contract](docs/ACCESSIBILITY.md) · [Sonic identity](docs/SONIC_IDENTITY.md) · [Semantic cue registry](sensory-cues.json)

Native HTML fields, material treatments, labels, validation, focus and selection controls. Accessibility and sensory preferences are first-class requirements. Audio assets have not been imported; private rights-cleared packs are separate from this public repository. Browser, assistive technology and native testing remain release gates.

## Typography Studio (v1.3 candidate)

[Interactive Typography Studio](typography.html) · [Semantic role specification](docs/TYPOGRAPHY.md) · [Font provenance](typography-fonts.json)

Compare Classic, Theatrical, Broadcast and Modern directions on the actual mechanical button and answer-panel components. Adjust font weights, letter spacing, answer size, capitalization and real labels. Exact Cinzel/Barlow candidate fonts can be loaded explicitly for the preview; the initial studio works offline with system fallbacks. No font redistribution or automatic runtime font requests. The approved button defaults remain unchanged. Typography approval and native validation are pending.

## Instrument Studio (v1.2 candidate)

[Interactive LED instrument studio](instruments.html) · [Hosted demo if Pages is enabled](https://forsalebyplus.github.io/Ben-And-Wicks-Design-System/instruments.html) · [Developer specification](docs/INSTRUMENTS.md)

Original seven-segment geometry, smoked glass, five metal housings, six optical colors, independently controlled brightness and power. Use for scores, time, tokens and numeric instrumentation. The existing Mechanical Studio now has independently configurable concealed plate, revealed plate and bezel: 405 panel material combinations, including porcelain white with black text and piano black with white text.

```js
import { createLedDisplay } from './web/led.js';
const display = createLedDisplay({label:'ROUND BANK', value:'077', cells:3, color:'amber', bezel:'gold'});
mount.append(display.element);
// Authoritative update:
display.update({value:'128'});
```

Load `web/led.css`. Both studios are self-contained HTML candidates; browser and native validation remain release gates.

## Mechanical Studio (v1.2 candidate)

**[Open the buzzer and answer-panel demo](mechanical.html)** · [Hosted playground, if GitHub Pages is enabled](https://forsalebyplus.github.io/Ben-And-Wicks-Design-System/mechanical.html) · [Developer specification](docs/MECHANICAL_STUDIO.md)

The original approved button stays unchanged. The new studio extends its physical design philosophy to circular buzzers and rotating answer plates: five face colors, five fixed metal bezels, slow diffused lighting, server-controlled ready/pending/won/locked states, and a mechanical 520 ms panel flip.

```js
import { createBuzzer, createAnswerPanel } from './web/mechanical.js';
const buzzer = createBuzzer({
  face: 'ruby', bezel: 'gold', state: 'ready',
  onBuzz: () => {
    buzzer.update({state: 'pending'});
    sendBuzzIntent();
  }
});
const panel = createAnswerPanel({rank: 1});
mount.append(buzzer.element, panel.element);
// After authoritative public events:
buzzer.update({state: 'won'});
panel.update({revealed: true, answer: 'PIZZA', points: 28});
```

Load `web/mechanical.css` alongside the module. The standalone demo includes both. These are procedural visual candidates, not replacement production artwork. The original MTR artwork remains the reference; native integration, browser execution and visual approval remain release gates. Run `python tools/test_mechanical.py` for the included browser checks.

## Try the demo

**[Interactive Mechanical Controls Lab](index.html)** — a self-contained HTML file. Download the raw file and open it in a browser; no build or dependencies required.

[Download the standalone demo](https://raw.githubusercontent.com/forsalebyplus/Ben-And-Wicks-Design-System/main/index.html)

The hosted demo will be available at [the GitHub Pages playground](https://forsalebyplus.github.io/Ben-And-Wicks-Design-System/) after Pages is enabled (Settings → Pages → Deploy from a branch → main / root). GitHub renders README Markdown rather than executing its JavaScript; the standalone lab is the interactive experience.

Try these configurations:

| Face | Bezel | Interaction | Example |
|---|---|---|---|
| Gold | Gold | Momentary | Join the Room |
| Emerald | Gold | Latch | Room Open |
| Ruby | Rose gold | Momentary | Stop |
| Sapphire | Chrome | Switch | Room Invite |
| Violet | Black nickel | Latch | Special Mode |
| Gold | Bronze | Momentary | Start Game |
| White | Nickel | Momentary | Continue |
| Black | Chrome | Latch | Room Locked |

Select any of seven face colors and five bezel finishes independently, choose an interaction mode, toggle illumination, inspect disabled/loading/focus states, and copy the resulting props.

## Quick start — web

```html
<link rel="stylesheet" href="./web/button.css">
<div id="mount"></div>
<script type="module">
  import { createButton } from './web/button.js';
  const control = createButton({
    label: 'Open Room',
    face: 'emerald',
    bezel: 'gold',
    mode: 'latch',
    selected: false,
    onChange: selected => control.update({
      selected, label: selected ? 'Room Open' : 'Open Room'
    })
  });
  document.querySelector('#mount').append(control.element);
</script>
```

Opt in per control: `createButton({label:'Ready', shape:'bubble'})`. Or set `--bw-button-bubble: 1` on a game container to shape all controls that omit the option. Explicit `shape:'pill'` overrides that scope; use `update({shape:undefined})` to restore inheritance. Set `--bw-button-height:56px` for a CSS-sized 56px button (14.56px bubble radius). The rendered height also follows direct CSS size overrides through ResizeObserver.

Serve module-based examples over HTTP, e.g. `python -m http.server 8000`. The standalone lab can be opened directly from disk.

## Quick start — React Native / Expo

For the new vector native package use `@benandwicks/native` (see [native package API](packages/native/README.md)); it supports `<MechanicalButton shape="bubble" label="Ready" style={{height:56}} />`. The old asset-based `native/` prototype below remains unchanged and is not the shape-enabled native package. Generate transparent artwork before using that legacy prototype.

```tsx
import { MechanicalButton } from './native/MechanicalButton';

<MechanicalButton label="Join the Room" onPress={joinRoom} loading={joining} />

<MechanicalButton
  mode="latch"
  label={roomOpen ? "Room Open" : "Open Room"}
  face={roomOpen ? "emerald" : "gold"}
  bezel="gold"
  selected={roomOpen}
  onChange={setRoomOpen}
/>

<MechanicalButton
  mode="switch"
  label="Room Invite"
  face="sapphire"
  bezel="chrome"
  selected={invitesEnabled}
  onChange={setInvitesEnabled}
/>
```

Selection is controlled by application state. For asynchronous server changes, block repeated requests with `loading`, commit selection after success, and report failures separately.

## Design contract

| Property | Values |
|---|---|
| face | gold, emerald, ruby, sapphire, violet, white, black |
| bezel | gold, rose, chrome, bronze, nickel |
| shape | pill (default), bubble (opt-in, radius = 26% of measured height) |
| mode | momentary, latch, switch |
| selected | Boolean for latch/switch |
| glow | Boolean; default true |
| disabled / loading | Prevent activation |
| motion | 8.2s breathing glow; 70ms press; 145ms release |

The bezel never depresses. Only the cap and its live label move. A latched cap stays recessed and illuminated until toggled off; a slider uses a moving knob. No hard moving shine streaks. Respect reduced-motion preferences, keyboard/TV focus, and accessible selection semantics. The canonical reference geometry is 430 × 70 logical pixels.

## Repository map

- [index.html](index.html) — interactive lab and example gallery.
- [web/button.css](web/button.css) — canonical V4-derived appearance.
- [web/button.js](web/button.js) — framework-neutral component.
- [tokens.json](tokens.json) — material and motion tokens.
- [native/MechanicalButton.tsx](native/MechanicalButton.tsx) — native integration candidate.
- [native/materials.ts](native/materials.ts) — native asset mapping.
- [tools/render_assets.py](tools/render_assets.py) — render 33 transparent PNG layers from the canonical CSS.
- [tools/test_web.py](tools/test_web.py) — browser acceptance tests.
- [docs/INTEGRATION.md](docs/INTEGRATION.md) — developer specification.
- [CHANGELOG.md](CHANGELOG.md) — changes.

## Native asset generation

The PNG binaries are generated locally, rather than checked into this initial source commit.

```sh
python -m pip install playwright
python -m playwright install chromium
python tools/render_assets.py
python tools/test_web.py
```

Optional: set `CHROMIUM_PATH` to an existing Chromium executable. The generator emits aligned 3× layers with transparent bleed. Verify native compilation and device parity on iOS, Android and tvOS before release; the browser is the visual master.

## Contributing and ownership

Use a pinned commit or approved version in each game. Review material or motion changes with screenshots and interaction tests. Keep production credentials, player data and business-sensitive information out of this public repository. Public visibility does not itself establish an open-source license; licensing terms are not yet selected.

No changes are made to the gameplay engine or existing game repositories.
