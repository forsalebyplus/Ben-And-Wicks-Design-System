# Data presentation — v1.17 candidate

Six independently usable web components. Apply `web/data.css` inside a `.bw-data` scope. Set `data-appearance=mechanical|lowProfile|minimal`, `data-finish=gold|nickel|silver`. The mechanical score face has its own depth prop. No forced stage or game artwork. This collection presents caller-owned data; it never decides ranks, eligibility, game scoring or token balances. Unknown numeric values use an em dash. Units are explicit; gameplay points are not tokens. Player initials are generated locally, not identities inferred from outside sources.

```js
import {createScoreDisplay,createPlayerCard,createLeaderboard,createStat,createDataTable,createBarChart} from './web/data.js';
```

## score

```js
const score = createScoreDisplay({ label: 'Total points', value: 280, duration: 600 });
mount.append(score.element);
score.update(330);
// On unmount: score.dispose();
```

## player

```js
const player = createPlayerCard({ name: 'Team Atlas', detail: '4 players',
  status: 'Ready', score: 280, accent: 'gold' });
mount.append(player.element);
player.update({ score: 330, status: 'Playing' });
```

## leaderboard

```js
const board = createLeaderboard({ rows: authoritativeRankedRows, unit: 'points' });
mount.append(board.element);
board.update(nextRankedRows);
// Supply ranks and rank changes; no ranking rules in the UI.
// On unmount: board.dispose();
```

## stats

```js
const stat = createStat({ label: 'Accuracy', value: 78, unit: '%',
  detail: 'Current session', change: '+4 percentage points' });
mount.append(stat.element);
stat.update({ value: 82 });
```

## table

```js
const table = createDataTable({ columns: [
  { key: 'name', label: 'Team' },
  { key: 'score', label: 'Points', align: 'end' }
], rows: authoritativeRows });
mount.append(table.element);
table.setSort('score', 'desc');
```

## chart

```js
const chart = createBarChart({ label: 'Accuracy', unit: '%', max: 100,
  rows: [{ id: 'a', label: 'Atlas', value: 78, accent: 'gold' }] });
mount.append(chart.element);
chart.update(nextChartRows);
```

## Data contracts

Leaderboard rows: unique string id, caller-supplied rank, name, score, optional detail, accent, change (positive means moved up). Preserve caller order; ties and rank rules are application-owned. Table rows require unique ids; columns supply keys, labels, optional format, sortable and numeric alignment. Sorting is local view order only; nulls sort last. Charts are nonnegative horizontal bars with labeled values and explicit scale; above-scale values are marked. Use tables or additional chart types for negative or complex series. Score displays animate between current displayed and new numeric value, exposing the authoritative target in accessible text; they never delay actual points. Rank movement uses keyed DOM rows and cancels old animations. Reduced motion is honored at update; score also settles on preference change. Caller should cancel/reconcile other animations on preference change and dispose on unmount. No live per-frame announcements. Demo status is announced once per simulated round; applications must avoid excessive live announcements. All components accept data updates independently; no network, audio, haptics or scoring logic. Native adapters, true accessibility review, responsive and browser testing remain outstanding. No existing game changed.

Every component has a working section in data.html and expandable code sample. Run `python tools/test_data.py` in a checkout with Playwright Chromium. Script supplied, not executed. Browser support for clipboard requires secure context; manual copying always possible.
