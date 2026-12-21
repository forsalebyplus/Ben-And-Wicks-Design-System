# Ben&Wicks Native — v1.31.0-rc.1
React Native vector implementation, based on the canonical **web commit [de679be77c23030ecd370be2a0245c9d56d68897](https://github.com/forsalebyplus/Ben-And-Wicks-Design-System/tree/de679be77c23030ecd370be2a0245c9d56d68897)**. No WebView, DOM, raster atlas, native bridge authored here, game assets, or dependency on older experimental `native/`. Intended for Expo SDK 58, React Native 0.88 via react-native-tvos and React 19.3, iOS/iPadOS/tvOS. Candidate until Apple simulator/device review.

## Install
From your Expo app, pin the reviewed Git commit or tag (see release notes; do not install from floating main). The root package exports TypeScript source for Metro:
```sh
npm install 'github:forsalebyplus/Ben-And-Wicks-Design-System#<reviewed-commit-or-tag>'
npx expo install react-native-svg expo-font
```
If npm rejects the RN TV alias as a peer, repeat with `--legacy-peer-deps` and verify the lock resolves RN TV 0.88.2-0. Retain the application's React 19.3 and `react-native: npm:react-native-tvos@0.88-stable` alias. Resolve and lock one React, one RN, and one `react-native-svg` version. This package has peer dependencies, not a bundled copy of RN. Example development target uses SVG 15.16.2; verify with `expo install --check` and CocoaPods. No Expo Go on tvOS. Build with the TV config plugin and separate native directories per platform; see [Expo TV guide](https://github.com/expo/expo/blob/main/docs/pages/guides/building-for-tv.mdx). No changes to Group Therapy's repo are made by this PR.

## Web → native usage
Same public names/options, including object-style factory calls, with React mounting semantics. The web factory returns `{element, update}`; the native factory returns a React element. DOM append, dataset/CSS variable mutations and imperative `update()` cannot work in React Native. Replace the render/mount boundary with JSX/state; change props by calling the factory again during render (or use the PascalCase components). No remount on ordinary prop changes with stable React keys. A screen that already passes identical options through a platform facade can switch imports; a screen directly calling DOM factory lifecycle APIs must adapt.

| Web | Native exports | Mapping |
|---|---|---|
| `createLedDisplay(options)` | `createLedDisplay(options)` / `<LedDisplay />` | label, value, cells, color, bezel, brightness, power; optional native glow |
| `createFlipboard(options)` | `createFlipboard(options)` / `<Flipboard />` | value, label, duration, motion; bezel, face, cellWidth, glyphSize are explicit equivalents of web inherited material/size variables |
| `createAnswerPanel(options)` | `createAnswerPanel(options)` / `<AnswerPanel />` | rank, revealed, answer, points, bezel, concealedFace, revealedFace, motion |
| `createButton(options)` | `createButton(options)` / `<MechanicalButton />` | label, face, bezel, shape, glow, mode, selected, disabled, loading, onPress, onChange; motion / hasTVPreferredFocus optional native props |

```tsx
import {createLedDisplay,createFlipboard,createAnswerPanel,createButton} from '@benandwicks/native';

export function Controls({hint, revealed, answer, points, selected, setSelected}) {
  return <>
    {createLedDisplay({label:'TIME',value:'1:18',cells:3,color:'ice',bezel:'nickel',
      style:{height:140}})}
    {createFlipboard({value:hint,label:'Hint',motion:true,bezel:'nickel',face:'graphite',
      cellWidth:104,glyphSize:72})}
    {createAnswerPanel({rank:1,revealed,answer:revealed?answer:undefined,
      points:revealed?points:undefined,bezel:'chrome',concealedFace:'graphite',
      revealedFace:'white',style:{height:150}})}
    {createButton({label:'Ready',mode:'latch',face:'violet',bezel:'chrome',
      selected,glow:false,onChange:setSelected,style:{height:90}})}
  </>;
}
```

### Prop reference
- **LED**: string/number value; digits, space, minus, colon and decimal; 1–12 digit cells, punctuation occupies a narrow extra slot, left-padding and overflow match the web (including `VALUE OUT OF RANGE`). All canonical LED colors: amber, ruby, emerald, sapphire, ice, violet. Brightness clamps .25–1, power defaults true. Native glow defaults false; explicit true adds a limited vector luminous edge. Segments are vector paths, not a font.
- **Flipboard**: value up to 20 UTF-16 code units (same web bound); colon/dot/space/minus separators, underscores are full glyph cells; label defaults Display, duration 440ms and clamps 0–2000, motion defaults true. Bezel gold and plate black default (web material defaults); graphite/nickel as requested. Width/glyph-size in logical units; uniformly shrink to container if necessary. For twelve letters on TV, make cellWidth and glyphSize large enough and allocate sufficient horizontal space. Individual changed cells use native-driver two-half hinge approximations; unchanged cells do not animate.
- **Answer**: rank defaults 1, concealed initially, gold bezel, burgundy front and gold revealed face; all nine plate faces supported. Controlled reveal only; never supply secret unrevealed answer/points. Model and accessibility redact concealed strings; reveal animation only displays authorized data. Conceal instant for privacy. Double-line answer, right-hand points. No game state or scoring logic.
- **Button**: momentary (onPress) or caller-controlled latch (onChange(nextSelected)), all seven faces and five bezels. Pressable uses native focus and Siri Remote Select routing, no custom key listeners, no duplicate press callback; disabled and loading suppress activation, accessibility exposes busy/selected/disabled. No glow normally by default. Selected latch has the same steady halo as web even with glow=false: the pinned CSS has a higher-specificity selected rule. We treat that as deliberate selected-state indication for compatibility, not ambient glow. Focus is a separate steady edge/halo. The web default glow=true remains unchanged; pass glow=false explicitly on web for ordinary no-glow parity. Native switch mode remains out of scope. `shape?: 'pill' | 'bubble'` defaults to pill, retaining the native package's existing height-scaled geometry. Bubble derives its outer radius from the measured height times 0.26; well/cap, focus and glow follow that radius. Example: `<MechanicalButton label="Ready" face="violet" bezel="nickel" shape="bubble" style={{height:56}} />`. A game can pass its desired shape through shared props; CSS inheritance is web-only.

All components accept React Native `style` and `testID`. Use allocated width/height/flex in native styles and large text at TV viewing distance; no 430/560/600px web max-width cap. Container size is measured with onLayout; vectors stay resolution-independent and no upscaled bitmaps are used. Parent should not clip focus/halo. RN points are logical, not physical pixels; test on 1080p/4K actual hardware.

## Shared visual source
Existing CSS and JSON are the canonical web masters. The shape ratio is defined once in core/tokens.json and projected to CSS and the generated native tokens. The prior web commit remains the historical baseline. `generate-tokens.mjs` parses their selectors, geometries, palette stops and font roles; checks matching materials and LED polygons against token JSON and the LED factory; generates `src/visual-tokens.generated.ts`. Native uses that generated immutable projection. No manually maintained second face palette. Shared source is **build-time**: core JSON projections, JSON/material checks and CSS extraction. New geometry or material changes must be made in the canonical web source by its own separately reviewed process, then regenerated. `npm test` refuses stale output.

## Modern typography
Bundle static OFL font files from the pinned upstream source listed in `typography-fonts.json`, include copyright/OFL notices, register exact aliases:
- **Barlow-Bold.ttf** → `Barlow-Bold` (display / flap glyphs; closest static weight to web 750).
- **Barlow-ExtraBold.ttf** → `Barlow-ExtraBold` (control labels).
- **Barlow-Medium.ttf** → `Barlow-Medium` (instrument label/utility; web label weight 650 is approximated by Medium).
- **BarlowSemiCondensed-Bold.ttf** → `BarlowSemiCondensed-Bold` (answer broadcast text/rank/points).
Use expo-font plugin or load aliases with `useFonts` before mounting; custom `fontFamily` prop for one component if a different registered font is required. No CDN at runtime, no font files distributed. The seven-segment LED is vector and unaffected by font choice.

## Example and validation
`example/App.tsx` is a shared scrollable iOS/tvOS screenshot route; uses all four actual components, controls for reveal/hint/latch/motion, disabled/loading, and TV preferred focus. The included standalone Expo config targets the exact consumer stack. Download the four static fonts into `example/fonts/` with their licenses; run from example:
```sh
npm install --legacy-peer-deps
npx expo install --check
EXPO_TV=0 npx expo prebuild --clean --platform ios
EXPO_TV=0 npx expo run:ios
# then cleanly regenerate for Apple TV (different native target)
EXPO_TV=1 npx expo prebuild --clean --platform ios
EXPO_TV=1 npx expo run:ios
```
On a Mac with Xcode and installed iOS/tvOS runtimes select the desired simulator; capture with `xcrun simctl io booted screenshot <path>.png` (boot only one device at a time or use its UDID). Verify device focus, press, reduce motion on/off, 1080p/4K sizing, 12-character hints, rapidly changing timer/hints and interrupted reveal. See review/README.md for comparison instructions. `npm test` executes pure model and generator checks. `npm run typecheck` checks source and example with the SDK-matched dependencies. Real Apple builds, screenshots, VoiceOver, performance and focus require targets; do not infer them from browser/model checks.

## Known differences / owner sign-off
1. Native button ambient glow and LED spill opt-in, unlike pinned web defaults; selected latch and focus indication preserved. Default web appearance remains unchanged; this candidate adds only opt-in shape geometry.
2. SVG gradients exact color stops, responsive geometry; inset CSS shadows/glass reflections, blur/spill and gradients on curved bevel edges approximated by vector edges; native glow uses static shadow/edge rather than CSS filter. No continuously changing per-segment blur.
3. Split flap uses clipped half-glyphs with scaleY hinge projection instead of 3D browser rotateX/perspective; answer uses two-phase scaleY flip with midpoint swap, instant conceal. Native driver runs transforms, no JS frame loop.
4. Fonts loaded by host and Apple text metrics differ from browser; fixed-weight approximation noted above; dynamic type controlled by native container, do device readability check.
5. Web returns imperative DOM handles; native factories return React elements. Native latch accessibilityState.selected approximates web aria-pressed. Public selection callbacks remain controlled; no switch implementation, intentionally out of scope.
6. The package is source candidate, not certified tvOS/iOS parity. Other existing native candidates are untouched.

## Slide to confirm (v1.31)

Import `SlideConfirm` and optional `SlideConfirmHandle`. See the [complete API and reset example](../../docs/SLIDE_CONFIRM.md). Native touch drag, accessibility double activation, TV hold, bubble shape and all materials. Actual Apple-device input verification remains a release gate.
