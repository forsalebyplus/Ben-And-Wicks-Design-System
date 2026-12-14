# Studio inventory

Start with [the centralized Design Studio](../studio.html). See [Studio guide](STUDIO.md). All original galleries remain available independently.

| Studio | Standalone | Reusable source | Documentation |
|---|---|---|---|
| Component reference | [component-reference.html](../component-reference.html) | component-registry.json | RELEASE_READINESS.md |
| Component completion | [completion.html](../completion.html) | web/completion.js, web/completion.css | COMPLETION.md |
| Sensory and asset lab | [experience.html](../experience.html) | web/experience.js | COMPLETION.md |
| Production sequencer | [sequencer.html](../sequencer.html) | web/sequencer.js | COMPLETION.md |
| Core theme lab | [core.html](../core.html) | web/core.js, web/core.css, core/tokens.json | CORE.md |
| Mechanical controls | [index.html](../index.html) | web/button.css, web/button.js | INTEGRATION.md |
| Buzzers / answer panels | [mechanical.html](../mechanical.html) | web/mechanical.css, web/mechanical.js | MECHANICAL_STUDIO.md, INSTRUMENTS.md |
| LED instruments | [instruments.html](../instruments.html) | web/led.css, web/led.js | INSTRUMENTS.md |
| Typography | [typography.html](../typography.html) | web/typography.css | TYPOGRAPHY.md |
| Selection controls | [selection.html](../selection.html) | web/selection.js, web/selection.css | SELECTION.md |
| Form controls | [forms.html](../forms.html) | web/forms.css | ACCESSIBILITY.md |
| Extended forms | [pickers.html](../pickers.html) | web/materials.css, web/pickers.css, web/pickers.js | PICKERS_AND_FLIPBOARDS.md |
| Flipboards | [flipboards.html](../flipboards.html) | web/materials.css, web/flipboards.css, web/flipboards.js | PICKERS_AND_FLIPBOARDS.md |
| Marquees | [marquees.html](../marquees.html) | web/marquee.css, web/marquee.js | MARQUEES.md |
| Advanced forms | [advanced-forms.html](../advanced-forms.html) | web/advanced-forms.js, web/advanced-forms.css | ADVANCED_FORMS.md |
| Data presentation | [data.html](../data.html) | web/data.js, web/data.css | DATA_PRESENTATION.md |
| Production cue director | [cue-director.html](../cue-director.html) | web/cue-director.js, web/cue-director.css | CUE_DIRECTOR.md |
| Screen production | [screen-production.html](../screen-production.html) | web/screen-production.js, web/screen-production.css | SCREEN_PRODUCTION.md |
| Sonic studio | [sonic.html](../sonic.html) | web/sonic.js, web/sonic.css | SONIC_ENGINE.md |
| Scene & lighting | [scenes.html](../scenes.html) | web/scene.js, web/scene.css | SCENES.md |
| Wallet & rewards | [wallet.html](../wallet.html) | web/wallet.css, web/wallet.js | WALLET.md |
| Navigation & feedback | [navigation.html](../navigation.html) | web/navigation.css, web/navigation.js | NAVIGATION.md |
| Production console | [production.html](../production.html) | web/production.css, web/production.js | PRODUCTION.md |
| Refined audio monitor | [audio-monitor.html](../audio-monitor.html) | web/audio-monitor.css, web/audio-monitor.js | AUDIO_MONITOR.md |

All standalone HTML files can be served from the repository root using python -m http.server 8000. GitHub source links are not executable previews; GitHub Pages must be enabled and deployed separately. No claim of successful hosted deployment. Typography candidates have opt-in external preview fonts. Forms are samples, not a complete form library. Inline-only exploratory designs are not canonical until implemented here. Native variants other than the initial mechanical button, native audio playback, EQ processing, complete navigation/dialogs, and full cross-modal scene orchestration remain outstanding. Browser tests are provided for existing collections but not all have been executed. Device and assistive technology validation are pending. Audio binaries and private project data are excluded.


Completion rule: each shared component requires an executable example, reusable implementation, documented API and copy-ready integration sample. Visual-only studies and future concepts must be labeled, and do not count as implemented. Audit older collections against this requirement before release. Native examples and device tests remain separate release gates.
