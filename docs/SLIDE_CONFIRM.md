# Slide to confirm (v1.31 candidate)

[Live component lab](../slide-confirm.html) · [Component reference](../component-reference.html#component=slide-confirm)

A deliberate action for choosing a Group Therapy prompt, submission, or other commitment on a shared screen. It is a **button**, not a value slider. One successful gesture calls the supplied callback once; subsequent gestures do nothing until reset. The application still owns authorization, server-side idempotency, and error handling.

## Web

Load canonical button styles followed by slide styles.

```html
<link rel="stylesheet" href="web/button.css">
<link rel="stylesheet" href="web/slide-confirm.css">
<div id="confirm" style="--bw-button-bubble:1"></div>
<script type="module">
import {createSlideConfirm} from './web/slide-confirm.js';
const control = createSlideConfirm({
  label:'Choose prompt', confirmedLabel:'Prompt chosen',
  face:'violet', bezel:'nickel', onConfirm: () => commitPrompt()
});
document.querySelector('#confirm').append(control.element);
// control.update({loading:true}); control.update({loading:false});
// control.reset(); // for next prompt, or after a failed commit
// control.destroy(); // on unmount
</script>
```

`element` is the mountable wrapper containing one actual HTML button and its adjacent live region. Props: label (default Slide to confirm), confirmedLabel (Confirmed), face, bezel, disabled, loading, onConfirm, optional shape. `update(patch)` preserves the latch and merges props. `reset()` clears the latch and active input; `destroy()` cancels input, observation and timers. Setting disabled/loading cancels unfinished input but preserves a completed latch. Default height 56px; set `--bw-button-height:48px` for compact controls. Shape inherits `--bw-button-bubble:1`, or explicit shape overrides scope. The track and thumb use the common 0.26 bubble ratio on their own measured heights. No animated glow in any profile.

## React Native (iOS/iPadOS/tvOS)

```tsx
import {useRef} from 'react';
import {SlideConfirm, type SlideConfirmHandle} from '@benandwicks/native';

const control = useRef<SlideConfirmHandle>(null);
<SlideConfirm ref={control}
  label="Choose prompt" confirmedLabel="Prompt chosen"
  face="violet" bezel="nickel" shape="bubble"
  style={{height:56}} testID="choose-prompt"
  disabled={false} loading={false}
  onConfirm={commitPrompt} hasTVPreferredFocus />;
// control.current?.reset();
```

Both implementations share the same reducer and canonical radius token. Native measures onLayout, uses vector materials, and scales the thumb travel to available width. Style height 48 or 56. All seven mechanical faces and five bezels are supported. There is no glow; focus uses the matching radius. Native loading/disabled block activation just like the mechanical button.

## Interaction and accessibility

- Start on the thumb and move right to at least 90% of **available thumb travel**, not 90% of total width. Confirmation happens at the crossing, before release. A tap, short drag, cancellation, losing focus, or disabling before confirmation does not commit. Release short springs back.
- The accessible name remains the original label. Keyboard Enter/Space and assistive button activation arm for 3 seconds; first activation announces “Activate again to confirm.” A second activation within the window confirms. Key repeats and pointer clicks do not count as accessible activation.
- On tvOS, focus the control with the Siri Remote and hold Select for one second; the track fills and then confirms. Short presses cancel. Accessibility activation has the same two-activation contract. `hasTVPreferredFocus` is passed to the RN TV Pressable.
- Reduced motion removes the return spring without changing drag, hold, or activation thresholds. Loading has a static indicator when reduced motion is active.

## QA and release gates

Unit tests cover shared deterministic gesture transitions, exact-once, reset, blocking, accessible double activation/expiry and TV hold timing. Chromium tests exercise real pointer, keyboard, shape, colors, loading and reduced-motion styling. Apple simulator/device builds and real Siri Remote, VoiceOver, Switch Control and iPad Full Keyboard Access validation are still required before production; unit tests and TypeScript do not prove device input delivery.
