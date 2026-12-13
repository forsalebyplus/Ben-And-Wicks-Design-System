# Game-owned identity and shared experience components

## Approved integration direction — Mind The Room home screen, 2026-12-13

Wes approved the updated visual mock as the integration reference. Existing MTR stage background, curtains, arch, floor, signature logo and logo marquee remain product-owned. Preserve their original artwork and composition, subject only to game-specific responsive layout adjustments. Do not redraw or wrap the logo in a generic marquee. Use shared rounded mechanical controls for Host a game, Join a game, Host it yourself and Sound check while preserving the action hierarchy, labels, handlers and layout intent. The blue/red buzzer artwork remains a game-owned asset unless separately approved for replacement.

The approved mock is a visual direction, not pixel-accurate production code. This repository stores the written reference; the image itself has not been uploaded. Do not copy private game assets into this public repo.

## Ownership boundary

- Game: unique logos, signature marquee artwork, stage/scenery, curtain art, arch geometry, theme-specific layout and assets, rules, gameplay and authoritative state.
- Shared system: reusable buttons, inputs, displays, frames, material tokens, typography roles, optional lighting/animation primitives, accessibility and semantic audio/haptic contracts.
- Integration: game supplies its own geometry, art, placement, theme overrides, cue timing and actions. Shared components render and respond to those inputs. Reusable generic marquee profiles favor rounded geometry; custom logo/brand silhouettes remain unrestricted.

No automatic reskin, logo replacement, stage standardization or gameplay rewrite. New component adoption requires screenshot comparison, interaction regression, platform and accessibility validation.


### MTR curtain presentation — owner clarification

MTR's intended presentation uses static curtain scenery and occasionally dissolves/fades to a fully closed curtain scene. Preserve these game-owned compositions and their existing presentation. Do not infer that an existing sliding Curtain helper in the source is the intended or active screen transition. No shared curtain component, fabric simulation or opening/closing animation is required. Generic crossfade/dissolve and fade-to-black are reusable motion primitives; a dedicated crossfade between arbitrary artwork layers is not yet implemented by the shared lighting controller. Game code determines when to change scenes. Respect reduced-motion preferences and keep essential accessible content independent of decorative scene transitions.
