# Advanced forms — v1.18 candidate

**Preferred custom range:** Use [Mechanical date range picker](DATE_PICKERS.md) for the approved tactile appearance. The native-field range below remains available for compatibility.

Seven independent web components. Load web/advanced-forms.css and wrap in .bw-advanced. Scope data-appearance=mechanical|lowProfile|minimal, data-bezel=gold|chrome|nickel|bronze|rose and data-surface=smoked|porcelain. Native date/color inputs deliberately retain OS picker behavior; these are not replacements for the earlier custom single-date calendar. No game identity or network logic. Import components from web/advanced-forms.js.

## autocomplete

```js
const search = createAutocomplete({items: games, onChange: selectGame});
mount.append(search.element);
search.setValue('mtr');
```

## multi

```js
const genres = createMultiSelect({items: genresList, max: 3, onChange: saveGenres});
mount.append(genres.element);
genres.setValue(['pop', 'house']);
```

## range

```js
const dates = createDateRange({min: '2026-01-01', max: '2027-12-31', required: true, onChange: saveRange});
mount.append(dates.element);
```

## color

```js
const color = createColorSelector({value: '#D7B474', onChange: setAccent});
mount.append(color.element);
```

## order

```js
const rundown = createReorderList({items: scenes, onChange: saveOrder});
mount.append(rundown.element);
```

## validation

```js
const field = createValidatedField({label: 'Room name', validate: async value => value.trim().length < 3 ? 'Enter at least 3 characters.' : ''});
mount.append(field.element);
const valid = await field.validate();
// On unmount: field.dispose();
```

## upload

```js
const transfer = createUploadStatus({onCancel: cancelTransfer, onRetry: retryTransfer});
mount.append(transfer.element);
transfer.update({filename: 'intro.mp3', state: 'uploading', percent: 42});
// Feed progress from your actual transfer adapter.
```

## Contracts and limitations

Autocomplete uses local substring matching, stable IDs and keyboard arrows/Enter/Escape. Only a selected ID is committed; blur clears uncommitted text. Multi-select uses native labeled checkboxes and an optional max, no custom popover. Date ranges return local YYYY-MM-DD strings; incomplete ranges are not complete even if not required, invalid ranges show errors. Color selector supports six-digit hex and native picker; invalid drafts do not replace selected color. Reorder list uses desktop drag handles and explicit up/down buttons for keyboard and touch; application owns persistence and rules. Validation accepts a synchronous or asynchronous function returning an error message or empty string; stale validation results are discarded, but underlying requests are not aborted. Upload status is controlled UI, not a transfer implementation; only the caller can report completion, retry or cancellation. Announce state transitions, not every progress tick. All callbacks are supplied by the application. Scope appearance and material tokens are candidate local CSS variables, not yet consolidated with the existing forms tokens. Browser, screen reader, mobile and native validation pending. No private game changes.

Standalone advanced-forms.html includes working examples, appearance and surface controls, code for each component, a simulated asynchronous name check and simulated file transfer. Clipboard requires secure context; manual copying available. Run node tools/test_advanced_forms.mjs for pure data-contract checks and python tools/test_advanced_forms.py for browser regression. 
