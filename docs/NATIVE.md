# Native library — v1.24 candidate

Native implementation candidates, not a completed parity release. Use with an existing React Native/Expo project; no new runtime package required for these samples. Copy native/ into the app's shared UI folder. Do not copy the public demo into a private game or replace approved art. For the existing MechanicalButton generate PNGs using tools/render_assets.py first, then import it directly from native/MechanicalButton. That implementation is preserved.

```tsx
import NativeDemo from './native/NativeDemo';
// Render NativeDemo in an isolated dev route.
```

Theme provider observes OS reduced motion and foreground/background state; app preferences still win. Native tokens are generated from core/tokens.json for the shared families; run node tools/generate_native_tokens.mjs --check. The native resolver is a separate candidate with equivalent layering and validated enums; parity tests and typecheck in target Expo app are required.

```tsx
<BWThemeProvider app={{bezel:'nickel',appearance:'lowProfile'}}
  preferences={{sound:false,haptics:false}}>
  <BWScore value={score}/>
  <BWLED value={score}/>
  <BWLeaderboard rows={authoritativeRankedRows}/>
  <BWField label="Room name" value={name} onChange={setName}/>
</BWThemeProvider>
```

Native exports: BWPanel, BWAction (simple action, not approved mechanical button), BWScore (count-up; accessible target), BWLED (rectangular segment approximation; no colon/decimal), BWPlayerCard, BWLeaderboard (caller order; no animated reordering), BWField, BWMultiSelect, BWNavigation, BWOverlay (Modal), BWProgress, BWFader (step buttons and accessibility actions; no drag), BWWallet (display only), BWBuild (native-driver opacity and vertical movement), usePreparedScreen (latest request, retention, cooperative abort; no deadline), createNativeHaptics (injected driver, opt-in and foreground guard). NativeDemo provides working source examples for these components in an Expo development route; it has not been compiled or run on a device here.

```tsx
const h = createNativeHaptics({enabled:userAllows,emit:async pattern=>{
 // application maps to supported Expo Haptics calls; verify device capability
 await yourDeviceAdapter(pattern);
}});
await h.fire('confirm');
h.dispose();
```

Use safe-area provider in the consuming app, platform audio session APIs, device testing and tvOS focus/remote behavior. Native LED and fader are simplified implementations, not pixel-identical web counterparts. Native marquee, flipboard, buzzers, answer panels, advanced date/color/upload/search, full audio/mixer/lighting, drag editing, full native screen-deck choreography and rich chart/table parity remain open. Native device, accessibility, performance, TypeScript and package compatibility validation are required before production. No unsupported claim of Expo/tvOS certification.

## Date controls (v1.28)

The new mechanical single and range date pickers are web candidates in web/dates.js. No native date control previously existed in this library; a native mechanical counterpart is not included. Retain target-platform date controls until native parity, locale, civil-date state, accessibility, keyboard/TV focus, and real-device tests are implemented and reviewed. See [Date pickers](DATE_PICKERS.md).

### v1.29 neutral button and skeleton notes
MechanicalButton now accepts white/black through its Face type, Core theme and static asset mapping, including cap, light, halo, and text treatments. Existing switch OFF label behavior remains; loading activity indicator uses the OFF ink. Generate all 33 PNG layers using tools/render_assets.py before importing. New PNGs, native build, device state/visual tests and assistive-technology tests have not been performed here. The web loading skeleton's animation/lifecycle API has no native counterpart yet; no parity claim.
