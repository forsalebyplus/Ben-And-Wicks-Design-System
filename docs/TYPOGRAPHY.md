# Typography Studio — v1.3 candidate

**Digital entertainment. Physical craftsmanship.**

Five semantic roles: theatrical display, broadcast questions/answers, mechanical control labels, utility text, and procedural instrumentation. Preserve existing logo art and approved button defaults. Four profile directions in the studio; classic is the baseline and the other three are candidates. The new CSS is explicitly scoped to `bw-type-scope`; nothing changes in existing components unless the scope is applied.

```html
<link rel="stylesheet" href="./web/button.css">
<link rel="stylesheet" href="./web/typography.css">
<div class="bw-type-scope" data-type-profile="theatrical" id="mount"></div>
```

The scope exposes CSS variables for family, weight, tracking, size and capitalization. For a single control, apply a nested scope. The studio uses real shared web button and panel source, not static screenshots. No font files or automatic external font calls are included. Click **Load candidate fonts** to request them from Google Fonts for comparison; the fallback status is explicit. System fallback metrics vary by platform. Actual font selection remains pending visual review.

## Native handoff requirements
Use semantic roles and per-role platform mappings, not scattered hardcoded names. After selection, pin exact OFL font files and weight mappings, retain notices, bundle locally for React Native/Expo and self-host web fonts. Confirm real weights load rather than synthesized styles. Keep the original LED vector segments. Preserve accessibility labels, full text, safe minimum size, dynamic scaling for utility text, and text fit in two-line panels. Never truncate a gameplay answer silently. Test longest real answers, 6/8-panel layouts, accented characters, television readability, iOS/Android/iPad/tvOS/web, focus, contrast, and platform font fallback. Fit rules require native measurement and are not implemented by these typography tokens alone.

## Licensing
Candidate Barlow families and Cinzel are third-party OFL-1.1 fonts, not original Ben&Wicks assets. See `typography-fonts.json` for upstream notices. No font redistribution in this commit. Production font provenance and pinned files require validation before release.
