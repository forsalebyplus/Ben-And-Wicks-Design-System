# Ben&Wicks Experience Engine

**Digital entertainment. Physical craftsmanship.**

> Software that feels like hardware.
> Hardware that feels like entertainment.

Three pillars:
- Mechanical UI — physically plausible tactile controls and instruments.
- Theatrical UI — cinematic stage, lighting and production presentation.
- Sensory UI — coordinated motion, light, sound and haptics.

The approved gold button is the quality benchmark. Fixed housings stay fixed; moving parts have distinct materials and realistic motion. Illumination is soft and meaningful, never a substitute for accessible state. Use procedural original geometry and owned or cleared artwork; avoid introducing runtime libraries merely for styling. Respect the original approved art and game-specific identity. A candidate is not approved production art until reviewed visually and tested on target devices.

Each component ships with original source, reusable tokens, configurable props, working examples, documentation, provenance and test coverage. The private game engine, scoring, arbitration, monetary state and server events remain outside this public library. Integrate via pinned versions with regression testing.

**Engage every available sense. Depend exclusively on none.**

See [Inclusive multisensory design contract](ACCESSIBILITY.md) and [Sonic identity](SONIC_IDENTITY.md). Accessibility is a release gate, not a theme or a certification.

**The interface should feel engineered, not decorated.** The approved gold button and restrained audio monitor establish mechanical and instrumentation benchmarks.

Marquees are the intentional theatrical exception to visual restraint. Give stage presentation richer light and physical presence; keep functional controls and operator instrumentation disciplined. Never trade accessibility for spectacle.


**Standardize craftsmanship, not identity.** Game-owned logos, signature marquees, scenery, curtains, stage floors, arches, and artwork remain game-specific. The shared library complements them with controls, fields, display instruments, typography roles, material options, sensory behaviors and accessibility contracts. No forced stage template, brand redraw, generic marquee overlay on a logo, or automatic asset replacement. The MTR home-screen integration mock approved by Wes on 2026-12-13 is the visual direction reference: retain the game-owned scene, logo, arch and theatrical composition; introduce shared rounded mechanical controls in their existing hierarchy. This is visual approval, not implementation or device approval. Preserve existing actions and authoritative gameplay behavior. Review actual game screens before changes; no modification of MTR or TuneTheRoom is authorized by this design approval alone.

Theatrical scope refinement: generic curtain effects are not a shared design-system requirement. Each game may independently choose whether it uses curtains or curtain choreography. Shared lighting and cue interpolation must remain independent of those assets and transitions.

MTR-specific clarification: static curtain scenery with occasional dissolve/fade to a fully closed curtain scene. Preserve game-owned presentation; only generic transition primitives belong in the shared motion library.


Architecture review rule: would a shared component remain useful if Mind The Room did not exist? If not, keep it game-owned. The library is not a stage kit; scene, sound and motion adapters accept game-defined assets and geometry.


**A screen should be produced, not merely rendered.** Prepare off-air, retain the current composition until critical assets are ready, choreograph independent build-ins and build-outs, settle cleanly and release the previous screen. Avoid flashes, unprepared cuts and layout shifts; never impose theatrical choreography on routine or urgent interactions. Game-specific composition and cue timing remain game-owned. See [Screen production](SCREEN_PRODUCTION.md).


Production profiles: Utility, Polished, Broadcast and Showtime are presentation policies, not game themes. High production value is not the same as high production complexity. Readiness, clean handoffs and intentional timing take priority over gratuitous animation. See [Production Cue Director](CUE_DIRECTOR.md).


Delivery contract: every implemented shared component ships with a full working demo, reusable source, copy-ready integration example, configuration and state documentation, and regression coverage. A visual mock or proposed API alone does not count as complete. Audit previously published collections for missing examples before final handoff.


RC checkpoint: [Release readiness](RELEASE_READINESS.md) controls adoption. [Claude handoff](CLAUDE_HANDOFF.md) and [migration guide](MIGRATION.md) preserve existing app identities and behaviors; native and device validation are not implied by source publication.
