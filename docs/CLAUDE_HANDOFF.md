# Claude handoff — RC checkpoint

Use the following as the implementation brief in a target app repository. Replace placeholders only with verified values. Do not execute a migration without owner approval.

```text
You are implementing the Ben&Wicks design system in [TARGET APP], using the reviewed commit [PINNED COMMIT] of https://github.com/forsalebyplus/Ben-And-Wicks-Design-System.

Read CLAUDE.md and the release-readiness manifest before modifying code. Use existing component source and demos. Treat the approved mechanical button as the visual benchmark. Standardize craftsmanship, not identity. Preserve all existing app/game-owned logos, scene art, navigation, behavior, authoritative scoring, server contracts, audio rights and user data. Do not redesign the application or introduce a generic stage.

First audit the existing app, including native iOS/Android/iPad/tvOS and web targets that actually exist. Inventory current component implementations, production builds, assets, state/data contracts, platform support and tests. Provide a migration matrix with exact source files, proposed replacement or wrapper, compatibility risks and acceptance checks. Identify candidate gaps explicitly. Do not implement unapproved substitutions.

Then implement approved changes incrementally, one collection at a time, with shared material/theme tokens, platform-specific components and user preference precedence. Keep the current screen active until the next composition is ready. Independent entrances and exits should feel like professional production. Respect reduced motion, focus, captions, audio/haptic opt-outs, and no essential-state gating.

Use core/tokens.json and the actual theme resolver; use native/ only where the implementation is available and validated. Do not invent parity. If a component is absent, implement a platform-appropriate candidate with a full demo, API examples and tests, and request review before adopting it. Do not change the original approved button or game-owned assets.

Run the web RC suite and target-app native typecheck, unit tests, build, device and accessibility checks. Verify visual screenshots against approved baseline, rapid input, slow/failed preparation, foreground/background, input focus, sound interruption and memory. Report all actual test commands and outputs, known gaps, source revision and remaining risks. Never claim release readiness without evidence.
```

Read docs/MIGRATION.md for sequencing. The reference workbench and collection studios are sources, not mandatory app layouts. Actual release remains blocked until docs/RELEASE_READINESS.md gates pass.
