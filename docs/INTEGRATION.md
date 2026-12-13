# Mechanical control integration

## Design intent
The fixed metallic bezel and recessed well must never move. Only the cap and live label depress. Gold/gold momentary is the approved V4 baseline; material variants extend it rather than replace it.

## States and motion
Momentary activates on release. Latch uses a controlled selected state and remains recessed on release and focus loss. Switch uses a knob and accessible checked state. Loading and disabled suppress activation. Preview states are visual testing controls only. Press: 1.5px down, scaleX .985, scaleY .90, brightness .75, 70ms. Release: 145ms. Halo opacity .12–.38 and face .08–.56 over 8.2s. Latched glow is steady. No traveling streak. Reduced motion stops cyclic motion.

## Integration
Start with the shared MTR Join the Room action on a feature branch. Preserve callbacks, haptics, focus routing and accessibility. Generate native assets before copying the native directory. Do not rebase or modify Poker/Euchre or unrelated gameplay. Use controlled selection and loading for async settings; only commit selection when the authoritative operation succeeds. Verify text scaling, focus, physical TV remotes, touch, keyboard, reduced motion and screen-reader semantics.

## Acceptance
Check fixed outer bounds on press, independent cap movement, release, latch persistence, switch semantics, all 25 material combinations, loading/disabled prevention, native reduced motion and frame pacing. Compare actual native devices against the browser master at 430×70, then test narrow and wide controls. Native asset stretching and the switch knob are candidates for further visual parity refinement.

## Governance
Version tokens and source together; regenerate native layers when CSS changes. Keep reference art separate from production assets. Use pinned commits and reviewed release versions. Do not add secrets or private data.
