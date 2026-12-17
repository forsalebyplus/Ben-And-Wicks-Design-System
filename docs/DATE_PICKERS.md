# Mechanical date pickers — v1.28 candidate

The approved date-control direction is a recessed date display, fixed satin-metal bezel, direct month/year navigation, a distinct outlined today mark, illuminated selection caps, and a continuous muted band between range endpoints. The single-date and date-range picker share exactly one calendar implementation. The existing time picker continues to use the same material palette.

Open [Date Picker Studio](../date-pickers.html) over HTTP. All controls in the studio are the actual module instances; the example today is fixed to 2026-12-16 for reproducible visuals. The production default is the current local date. The earlier inline `createCalendar` and browser-native `createDateRange` are unchanged compatibility controls, not the preferred new design.

## Installation and use

Load `web/materials.css` then `web/dates.css`. The component owns its material scope (no caller wrapper needed).

```js
import { createDatePicker, createDateRangePicker } from './web/dates.js';

const date = createDatePicker({
  label: 'Event date',
  value: '2026-12-19',
  min: '2026-01-01', max: '2027-12-31',
  bezel: 'gold', face: 'gold', surface: 'smoked',
  name: 'eventDate',
  onChange: value => saveEventDate(value)
});
const dates = createDateRangePicker({
  label: 'Event dates',
  start: '2026-12-18', end: '2026-12-23',
  startName: 'startDate', endName: 'endDate',
  required: true,
  disabledDates: ['2026-12-25'],
  onChange: ({start, end, complete, error}) => {
    if (complete && !error) saveEventRange(start, end);
  }
});
mount.append(date.element, dates.element);
date.setValue('2026-12-20'); // silent authoritative update
dates.setValue({start:'2026-12-21', end:'2026-12-24'});
date.update({bezel:'chrome', face:'sapphire', surface:'porcelain'});
date.open();
date.close();
// On unmount, dispose any open dismissal listener:
date.dispose();
dates.dispose();
```

## Contract

- `createDatePicker(options)` returns `{element,getValue,setValue,update,open,close,dispose,validate}`.
- `createDateRangePicker(options)` returns the same shape. Single values are ISO local civil dates (`YYYY-MM-DD`) or an empty string. Range values are `{start,end,error}`; its callback adds `complete`. Same-day ranges are valid, and day count is inclusive. A range across a disabled date is invalid.
- Single date selection commits immediately, then closes the disclosure; Today selects the local today. Range clicks edit a **draft**, select endpoints in either order, and commit only with Apply. Today navigates the range view; Cancel, Escape, clicking away, or toggling the field closed discard the draft. Clear immediately commits empty values, independent of draft, when allowed. Required mode hides Clear.
- The empty optional selection is valid. A partially selected range is a draft, not a committed value. Programmatic `setValue` returns boolean; invalid nonempty values are rejected and preserve the last valid committed value. Value updates and visual updates do not fire callbacks. The `update` method merges options; invalid new bounds/enums throw, and previously committed selections made invalid by new constraints are cleared without callbacks. Caller-owned state should reconcile after constraint changes.
- `validate()` returns an empty string or validation message. Optional hidden inputs submit ISO values under `name` or `startName`/`endName`; disabled inputs are not submitted. Since hidden fields do not participate in native browser constraint validation, the consuming form must use `validate()` and server validation before submission. No implied persistence, timezone conversion, or scheduling.
- `open()`, `close()` and `dispose()` affect presentation only; inline controls are always visible and have no disclosure to dismiss. `dispose()` removes the outside-click handler and disables interaction, so call it before removing an instance.

## Customization

| Option | Values / default |
|---|---|
| `appearance` | mechanical (default), lowProfile, minimal |
| `bezel` | gold (default), rose, chrome, bronze, nickel |
| `face` | gold (default), burgundy, ruby, emerald, sapphire, violet, graphite, white, black |
| `surface` | smoked (default), porcelain, black, ivory; independent of selected face |
| `size` | compact, regular (default), large; nominal day height 40/44/50 px |
| `selectionShape` | rounded (default), circle, square; range endpoints retain continuous edges |
| `presentation` | disclosure (default), inline; defaultOpen opens the disclosure initially |
| `glow`, `motion` | true by default; OS reduced motion takes precedence |
| `label`, `placeholder` | human-readable field label and empty value placeholder |
| `min`, `max` | inclusive ISO civil dates; default 1900-01-01 through 2100-12-31 |
| `disabledDates` | array of ISO dates excluded from selection and range interiors |
| `required`, `disabled`, `readOnly`, `loading` | false by default |
| `clearable` | true by default; required hides Clear |
| `locale` | Intl date formatting, default en-US; Gregorian calendar, English control/status strings |
| `weekStart` | 0–6 (Sunday through Saturday), default 0; explicit day-of-week preference |
| `showOutsideDays` | true by default; false hides adjacent-month cells |
| `dismissOnOutside` | true; demo disables it only to keep the two calendars open side by side |
| `today` | optional valid ISO date injection for deterministic tests; default actual local today |

Independent colors are CSS-compatible values:

| Property | Instance CSS variable |
|---|---|
| selectedFaceColor | --date-selected-face |
| selectedInk | --date-selected-ink |
| rangeColor | --date-range-color |
| rangeInk | --date-range-ink |
| todayColor | --date-today-color |
| fieldColor | --date-field-bg |
| fieldInk | --date-field-ink |
| focusColor | --date-focus |
| glowColor | --date-glow-color |

Selected face and text default to the selected material. The field and range defaults follow the surface. Set instance properties through `update` or override the custom properties after the library styles; pass undefined to restore defaults. The application is responsible for sufficient contrast when custom colors are supplied.

Use core theme preferences without replacing the visual implementation:
```js
const theme = resolveTheme(/* application/screen/component/user layers */);
date.update({
  appearance: theme.appearance, bezel: theme.bezel, face: theme.plate,
  surface: theme.surface, glow: theme.glow, motion: theme.motion
});
```

## Accessibility

Native buttons and month/year selects provide a real accessible control surface. The labeled disclosure uses aria-expanded, aria-controls and aria-describedby. Dates have full spoken calendar labels, selected state through aria-pressed, and aria-current=date for today; range endpoints and interior days are named. Each grid has a single roving tab stop among available current-month dates. Arrow keys move by day/week (skip disabled days); Home/End move within the week; Page Up/Down moves by month; Shift+Page Up/Down moves by year. Enter/Space activate the focused native button. Arrow Down opens the closed field and focuses the selected/first available date. Escape cancels the draft and restores field focus. Tab follows ordinary document order; this is a nonmodal disclosure, not a modal dialog. Focus and selection are visually separate. Disabled, read-only and loading states block interaction. Reduced motion disables mechanical press transitions; forced-colors styling is included. Locale affects date and day/month names, not translations of all UI strings.

## Validation status

Run `node tools/test_date_pickers.mjs` and `node tools/test_date_picker_events.mjs` for pure civil-date math/constraints and synthetic DOM event wiring. Run `CHROMIUM_PATH=/path/to/chromium python tools/test_date_pickers.py` for actual browser acceptance (including mobile-width layout, CSS, range commit, keyboard and reduced motion). Pure and synthetic event suites were run successfully; the browser executable was absent in this authoring container, so real rendering/interaction tests must run in the consuming environment. Native, screen-reader and physical-device validation are still open; no new native date implementation is asserted. Use the existing native/target platform date control until a controlled native mechanical counterpart is reviewed and tested.
