# ShareSync Data Visualization Standards

**Design system:** Graphite & Atlantic  
**Visualization engine:** Apache ECharts 6.1.0 (self-hosted at `frontend/assets/vendor/echarts/echarts.min.js`, `1,121,883` bytes raw, Apache License 2.0 + `NOTICE` preserved)  
**Existing engine:** Chart.js remains during staged migration

## 1. Purpose

Every chart must help answer a real financial question. A chart is not included because it looks fashionable or because a library offers that type.

Before adding a chart, document:
- Question being answered.
- Source endpoint/table.
- Input fields and units.
- Aggregation/transformation formula.
- Date range and sampling frequency.
- Missing-data behavior.
- Limitations and freshness.
- Accessible text/table alternative.

## 2. Visualization selection

| Question | Preferred form | Required data |
|---|---|---|
| Portfolio value over time | Minimal line chart, optional comparable benchmark | Dated portfolio valuation snapshots |
| Portfolio composition | Treemap grouped by sector; sorted horizontal bar fallback | Current market value/weight and reliable sector |
| Per-holding contribution | Diverging horizontal bar around zero | Per-holding P/L contribution with realized/unrealized definition |
| Individual stock price action | OHLC candlestick | Genuine open, high, low, close observations |
| Trading activity intensity | Volume bars beneath candlestick | Actual volume observations |
| Price history at a glance | Inline sparkline | Sufficient dated observations per holding |
| Cash movement/reconciliation | Waterfall | Reconciled opening/closing cash and categorized signed flows |
| Return pattern through time | Calendar heatmap | Reliable daily/monthly portfolio returns |
| Drawdown depth and duration | Underwater chart | Reliable valuation history and documented high-water-mark calculation |
| Return dispersion | Histogram/box plot | Adequate sample of valid periodic returns |
| Risk/return relationship | Scatter plot | Comparable risk and return observations with clear period |

Do not use a treemap for a tiny category set when sorted bars communicate more clearly. Do not use candlesticks when only closing prices exist. Do not show volume when it is missing. Do not interpolate missing observations without explicitly labelling the derived data and method.

## 3. Graphite & Atlantic chart tokens

Use:
- Graphite `#20292D`
- Atlantic `#285F73`
- Steel `#7896A5`
- Copper `#B77A53`
- Porcelain `#F4F5F3`
- White `#FFFFFF`
- Positive `#147A63`
- Negative `#B24B50`

Most charts should use one primary series plus a secondary neutral series. Reserve positive/negative colors for data where sign has actual financial meaning. Do not color every category a different bright hue.

Chart surface is transparent or the surrounding neutral surface. Gridlines are sparse and subtle. Axes are only as visible as needed to understand scale. Use direct labels where practical. No gradient areas, glow, 3D, neon, excessive animation or ornamental borders.

## 4. Apache ECharts adoption gate (Prototype Results & Data-Integrity Rules)

Apache ECharts 6.1.0 (`echarts@6.1.0`, Apache License 2.0) is self-hosted without a bundler at `frontend/assets/vendor/echarts/echarts.min.js` (`1,121,883` bytes raw; `LICENSE` and `NOTICE` included).

Shared reusable wrapper modules under `frontend/js/charts/`:
- `echarts-theme.js` — Graphite & Atlantic light/dark semantic palettes & muted non-rainbow allocation ladder.
- `chart-formatters.js` — BDT (`৳`), compact lakh/crore, percentage, volume (`null` → `"Not recorded"`, genuine `0` → `"0"`), and date formatters.
- `chart-lifecycle.js` — Duplicate-instance prevention, `requestAnimationFrame`-throttled `ResizeObserver`, automatic disposal of detached containers during theme refreshes, `sharesync:themechange` + `data-theme` `MutationObserver`, `prefers-reduced-motion`, and `beforeunload` cleanup.
- `portfolio-charts.js` — **Implemented (Dashboard):** Portfolio Allocation **Treemap** (SVG renderer) with automatic and user-toggleable **Sorted Horizontal Bar** fallback. Enforces a single consistent sizing metric across the entire dataset (`marketValue` only when every category has a valid positive value; otherwise `allocationPercentage` for all categories).
- `market-charts.js` — **Implemented (Company Profile):** Company **OHLC Candlestick + Volume** pane (Canvas renderer) using genuine MySQL `company_price_history` records (`84,561 / 84,561` rows contain full OHLC; `81,858` rows contain volume).
  - **Strict OHLC validation:** Candlestick mode requires **100%** of rows in the requested period to have finite positive `openPrice`, `highPrice`, `lowPrice`, `price` satisfying `high >= max(open, close)`, `low <= min(open, close)`, and `high >= low`. No synthetic OHLC values are generated. Incomplete series fall back to a genuine close-price line (`connectNulls: false`) with an explicit `#companyChartMeta` notice (`Close Price Only (OHLC incomplete: X/Y)`).
  - **Volume integrity:** Missing volume stays `null` (rendered as a gap, never converted to `0`); genuine `0` volume remains distinct and displays `"0"`. The volume pane is enabled only when non-zero volume exists and coverage is `>= 50%`.

- `analytics-charts.js` — **Implemented (Analytics & Investment Intelligence):**
  - Company Asset Allocation sorted horizontal bars (SVG).
  - Per-holding Unrealized P/L Contribution diverging horizontal bars centered at `৳0` (SVG).
  - Investment Intelligence Close Price line (Canvas, adaptive BDT Y-axis, `connectNulls: false`).
  - Investment Intelligence Moving Averages `Close` / `SMA 50` / `SMA 200` (Canvas, Steel / Atlantic / Copper).
  - Investment Intelligence Underwater Drawdown chart anchored at `0%` (Canvas, semantic Loss).

Future Stage 3.2+/4 chart recommendations (not yet implemented): inline holdings sparklines, cash-flow waterfall, calendar heatmap, return histogram/box plot, and risk/return scatter.

Official resources:
- https://github.com/apache/echarts/releases/tag/6.1.0
- https://echarts.apache.org/en/feature.html
- https://echarts.apache.org/handbook/en/best-practices/canvas-vs-svg/
- https://echarts.apache.org/en/download.html

License: Apache License 2.0. Preserve the actual distribution's license and third-party notices.

Before adopting:
1. Inspect current frontend packaging/runtime. Do not introduce a large bundler solely for ECharts.
2. Pin `echarts@6.1.0`.
3. Self-host production bundle; do not load from a public CDN at runtime.
4. Prototype portfolio treemap and company OHLC candlestick (or close-only line if OHLC is absent).
5. Compare bundle size, initialization, resize, interactivity, tooltip quality, keyboard/accessibility support and light/dark visual quality against Chart.js.
6. Use SVG renderer for small/medium charts when appropriate; use Canvas for dense data when browser testing shows a benefit.
7. Use a common wrapper for theme tokens, formatters, tooltips, no-data states, resize lifecycle and disposal.
8. Keep existing Chart.js charts until ECharts equivalents are tested and accepted.
9. If the benefits do not justify complexity, retain Chart.js and selectively implement required patterns.

## 5. Interaction, accessibility and performance

- Tooltips must show units, currency, date and data source/freshness where useful.
- Crosshair/axis pointers should help read exact values without visual clutter.
- Zoom and brush controls should only appear where data volume and use case justify them.
- Support pointer and touch.
- Provide chart summary and data table/text alternative.
- Use keyboard-accessible external controls for time range/filters.
- Resize charts using ResizeObserver or a well-managed equivalent.
- Avoid initializing the same chart twice.
- Dispose chart instances when the owning view is removed/recreated.
- Respect `prefers-reduced-motion`; do not use animated count-ups or visual effects suggesting live data.
- Never claim realtime data unless the data source actually streams realtime observations.

## 6. Stage-specific recommendations

### Dashboard
- Main value/performance trend line with meaningful range selector.
- Composition treemap (or sorted bar fallback).
- Holdings table with sparklines where sufficient observations exist.
- Optional P/L contribution chart if it adds insight.
- Do not overcrowd the overview with advanced risk charts.

### Portfolio
- Holdings table first.
- Treemap for concentration, if useful.
- Diverging per-holding P/L contribution chart, clearly labelled.
- Inflation-adjusted return summary with its formula/period visible.

### Company profile
- OHLC candlestick only with true OHLC values.
- Volume pane only with real volume.
- Close-only line fallback.
- Clear last-updated date/time and missing-data messaging.

### Analytics / Investment Intelligence
- Drawdown, heatmap, histogram/box plot and risk/return scatter only where underlying observations and sample sizes are adequate.
- Never use a radar chart as a generic container for unrelated metrics.

## 7. Acceptance criteria

- Every visual maps to an explicit question and verified data fields.
- No new chart uses hard-coded or synthetic production values.
- No misleading interpolation or inferred OHLC/volume.
- Light/dark themes are legible.
- Charts render correctly at 1440×900, 1366×768, 1024×768, 768×1024 and 390×844.
- No console errors, duplicate chart instances or unbounded resize loops.
- No decorative gradients or rainbow palettes.
- Existing Chart.js behavior is preserved until migration is explicitly verified.
