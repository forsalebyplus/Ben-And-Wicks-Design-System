# Mechanical Buzzer & Answer Panel — v1.1 candidate

## Scope
Dependency-free web reference implementation and interactive demo. This is a component-family material study, not approval to replace the established Mind The Room art, game engine or screen layout. Existing artwork remains the visual reference. The native app must preserve team identity, touch-down arbitration, latency, haptics, sound, focus and reduced-motion behavior. No changes to private game repositories.

## Buzzer
The fixed housing and recessed well never scale, translate or rotate. Only the independent dome compresses (scale .94 over 70ms, returns over 145ms). The light breathes on an 8.2s cycle. Five face colors and five metal finishes are independent. The ring conveys state; text/accessibility must also convey state, never color alone. No traveling sheen.

| State | Meaning | Interaction |
|---|---|---|
| idle | not armed | blocked |
| ready | authoritative window open | dispatch on intentional press-in |
| pending | intent sent, result unknown | blocked, no winner claim |
| won | server confirmed | steady ring, no repeat |
| locked | another player won or no eligibility | dim dome, blocked |

```js
import {createBuzzer} from './web/mechanical.js';
const buzzer = createBuzzer({
  face:'ruby', bezel:'gold', state:'ready',
  onBuzz: () => {
    buzzer.update({state:'pending'});
    sendBuzzIntent(); // existing authoritative game path
  }
});
mount.append(buzzer.element);
// On authoritative result:
buzzer.update({state:'won'});
```

The controller must use one intent per window, reconcile timeout/reconnect against server state, and never infer a win from touch-down. The lab's delayed result is simulated. Actual host/phone app owns haptic, sound and server timing. Keyboard press and assistive-technology clicks are supported in the web reference.

### Existing art adapter
Optional `housingArt` and `domeArt` URLs must be supplied together, from approved original art separated into independently aligned layers. Housing art covers the whole button; dome art fills the inner 74% square. Both must preserve transparent edges; do not crop a moving image with a baked-in gold bezel. Review exact alignment against the real MTR source art, not the procedural demo. Use aspect-preserving sizing. The top-down view is Phase 1; a matching podium perspective, true native layers and mobile/TV device parity are separate acceptance gates. Do not claim that the procedural study is the approved artwork.

## Answer panel
Fixed metallic frame, dark well and two-sided plate. 520ms horizontal-axis flip. Concealed rank on front; live answer and points on back. Reduced motion switches instantly. Frame remains fixed. Answer and points are never sent to the component before a server-authorized reveal; do not ship concealed content to clients at all. DOM is cleared on conceal; a visual component is not an access-control boundary.

```js
import {createAnswerPanel} from './web/mechanical.js';
const panel = createAnswerPanel({rank:1});
mount.append(panel.element);
// Only after public reveal:
panel.update({revealed:true, answer:'PIZZA', points:28});
```

For native: use existing MTR slot/reveal logic, preserve rank keys and public projection, animate only the plate using React Native Animated; use a perspective transform or two-layer swap at 90 degrees if the target cannot render a native 3D flip. Use the existing sound cue once per reveal event. Reconnect should render the authoritative state directly rather than replay every cue. Preserve existing answer widths, six/eight answer layouts and text-fitting logic. The procedural web reference is not a drop-in replacement for MTR's production art.

## Verification before adoption
- Compare real MTR phone and stage captures with existing approved art.
- Fixed housing/frame pixel bounds; independent dome/plate travel; state transitions and reduced motion.
- Test keyboard/assistive technology, tvOS focus, touch-down input, lockout and reconnect.
- Verify short and long answers, localization, two-line fitting, contrast, layout and safe areas.
- Run existing MTR tests for buzz adjudication, answer secrecy, sound and gameplay state.
- No new runtime graphics dependencies. Track rights and provenance separately for any imported artwork or audio.

Run browser checks with `python tools/test_mechanical.py` after installing Playwright/Chromium as documented in the root README. Browser and native execution are release gates; do not treat source review as device validation.
