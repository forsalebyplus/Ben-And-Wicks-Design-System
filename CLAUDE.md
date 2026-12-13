# CLAUDE.md — Ben&Wicks implementation contract

## Source of truth
Use this repository at a pinned, reviewed commit. Start with docs/EXPERIENCE_ENGINE.md, docs/GAME_IDENTITY.md, docs/CORE.md, docs/ACCESSIBILITY.md, docs/RELEASE_READINESS.md and component-registry.json. A source candidate is not proof of validation. Use actual source and executable examples, not a recreation from screenshots. Never call a component complete based on a mock or a proposed API. Respect the release-readiness manifest.

## Six principles
1. Digital entertainment. Physical craftsmanship.
2. Software that feels like hardware. Hardware that feels like entertainment.
3. Engage every available sense. Depend exclusively on none.
4. The interface should feel engineered, not decorated.
5. Standardize craftsmanship, not identity.
6. A screen should be produced, not merely rendered.

## Non-negotiable preservation
- Preserve the existing game's logo, composition, assets, stage/curtain treatment, navigation and authoritative state. MTR has static curtain art and occasional dissolve to closed; no generic curtain animation. No forced stage, logo redraw or UI overhaul.
- The approved mechanical control has fixed bezel and separately moving cap, soft slow diffusion, no moving shine streaks. Do not alter original visual masters without explicit review.
- Gameplay, timing, scoring, arbitration, entitlements, wallet and transactions belong to the application/server. Presentation follows authoritative state. Never award or validate via animation.
- Never publish private code, personal data, private audio/visual assets, secrets or unclear-rights assets. Do not treat public visibility as an OSS license.
- No unnecessary runtime dependency. Native implementation must use platform-appropriate behavior rather than copying CSS screenshots.

## Development workflow
1. Audit the target app and enumerate actual components, routes, platform targets, data contracts, existing production choreography and asset ownership. Record screenshots and test behavior before change.
2. Map existing controls to real library implementations; document gaps and exact proposed migration. Prefer opt-in wrappers and narrow adapters. Do not change any game without explicit authorization.
3. Use core/tokens.json, resolveTheme or resolveNativeTheme. App -> screen -> component -> user preferences. Respect OS reduced motion and independent audio/haptic/lighting opt-outs.
4. Build off-air, wait for critical readiness, retain existing composition on failure, choreograph individual elements, keep persistent regions outside the transient deck. Cancel obsolete preparations; reconcile on background/resume.
5. Use Utility/Polished/Broadcast/Showtime as behavior profiles, not themes. Urgent input and essential state never wait for animations. Use cue director for presentation-only events; deduplicate authoritative events externally. Sound and haptics are optional.
6. For each new component deliver working demo, reusable implementation, API, sample code, state variants, accessibility and test coverage. Keep existing galleries and original art intact.
7. Test target platforms, no silent regressions. Run tools/run_rc.py for web/pure checks; compile and test native separately. Report actual results and open gates. Do not declare production release while any critical gate remains blocked.
