# Ben&Wicks Design Studio — v1.26 RC checkpoint

The centralized developer workbench indexes all 24 indexed workbench entries. It embeds their actual executable pages rather than recreating their appearance. Each studio continues to own its configuration, demo controls and behavior. The Studio exposes search by component name, group and source filename, responsive/phone/tablet/desktop preview widths, reset, standalone links, source and documentation inspection, copying, deep links (#studio=advanced), and readiness inventory.

## Run locally

```sh
git clone https://github.com/forsalebyplus/Ben-And-Wicks-Design-System.git
cd Ben-And-Wicks-Design-System
python -m http.server 8000
```

Open http://localhost:8000/studio.html. No npm install or bundler is required. The entry HTML contains its catalog and UI; the actual demos and source files must be present in the checkout. Source fetch and clipboard may be restricted when opened directly from disk. GitHub Pages is a separate hosting step, not verified as deployed. GitHub blob URLs are source links, not executable previews. Only one demo iframe is mounted; leaving a studio or opening source removes it to avoid parallel timers and sound. Individual pages still own cleanup and audio consent.

## Catalog and release gates

studio-catalog.json indexes existing checked-in assets; web/studio.js provides the pure filter and selection helpers. Catalog entries are collection-level, with topic names searchable, not a count of distinct production-ready components. The studio uses an embedded copy of the catalog/helpers to work without module fetch; keep copies in sync when updating. The component-reference workbench provides individual entries and isolated candidates for selected factories; not every component yet has a dedicated fully validated configurable demo, unified token application across frames, an automatic source-to-props generator, drag-and-drop cue editor, or native runtime preview. Existing local material controls remain inside each studio. Some legacy pages have collection-level rather than individual integration examples. Audit these against the delivery contract before Claude handoff; do not label mock-only concepts implemented.

The approved button visual baseline is unchanged. Native button code is an implementation candidate; other native components, full browser/AT/device validation, remaining core token migrations, and actual cross-modal coordination remain outstanding. No private MTR assets, app code, or audio packs are included. Public visibility does not establish a license.

Test: node tools/test_studio.mjs (catalog/filter contracts); python tools/test_studio.py (browser navigation, embedded demo, source fetch and audit). Browser script must run against a local HTTP server; it starts its own loopback server.

The individual component workbench copies complete executable HTML for isolated examples (place in checkout root), including the actual module imports and sample callbacks. Collection-only entries link their full demo and initialization documentation.

Selection controls (v1.27 candidate) adds six individual API entries and the dedicated selection studio. Broader form audit remains open.
