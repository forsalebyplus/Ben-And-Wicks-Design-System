# Inclusive multisensory design contract

**Engage every available sense. Depend exclusively on none.**

Target WCAG 2.2 AA for web and equivalent applicable native accessibility requirements. This is a design and release objective, not a legal certification or guarantee of ADA compliance. Validate complete game flows, including timed competition, against platform accessibility APIs, assistive technology and user testing.

- Meaningful controls expose names, roles, values, state and actions. Use native form semantics and associated persistent labels. Provide explicit errors, correction guidance and programmatic associations.
- Text contrast target 4.5:1 for ordinary text, 3:1 for qualifying large text; meaningful non-text UI boundaries and state indicators 3:1 where required. Measure all gradients and state variants, not just tokens. Never depend on color alone.
- Keyboard, switch access, screen readers and TV remote focus; logical navigation, visible and unobscured focus. Aim for at least 48 CSS px/logical units for primary touch targets, verify platform-specific geometry.
- Provide captions/text equivalents for meaningful cues and speech, spoken status when appropriate, and visual indicators independent of audio. Do not spam assistive technology with frame-by-frame meter or timer updates.
- Honor reduced motion and offer persistent independent sound, music, speech, effects, and haptic preferences; no automatic preview audio. Limit flash and avoid unnecessary animation.
- Allow scalable text and reflow; do not silently truncate gameplay answers. Time adjustments and accessible alternative game modes must be designed with fair scoring and server authority. Do not claim a timing exception without review.
- Test VoiceOver, TalkBack, web screen readers, keyboard, switch control, tvOS remote, low vision, color-vision differences, captions and muted/reduced-motion flows. Automated checks are necessary but insufficient.
- Existing components are candidates until these checks are complete; approved artwork does not imply accessibility approval.

References: https://www.w3.org/TR/WCAG22/ and https://www.ada.gov/resources/web-guidance/
