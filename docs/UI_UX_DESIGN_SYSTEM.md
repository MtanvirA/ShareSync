# ShareSync UI/UX Design System

**Status:** Graphite & Atlantic implemented on Stage 1 & 2 pages; ECharts 6.1.0 prototypes live on Dashboard and Company Profile  
**Design direction:** Quiet, technical financial workspace with strong data hierarchy  
**Navigation:** Two-tier horizontal top navigation  
**Typography:** Official self-hosted Google Sans (SIL OFL 1.1)  
**Visualization direction:** Data-first, chart-form chosen by analytical question; Apache ECharts 6.1.0 self-hosted (`1.07 MB` raw / `1,121,883` bytes, Apache 2.0)  
**Frontend:** HTML5, CSS3, Vanilla JavaScript, Bootstrap 5.3.8, self-hosted ECharts 6.1.0, existing Chart.js during staged migration

## 1. Product Principles

1. Financial clarity before decoration. Data visualizations must answer a specific question, not decorate a page.
2. Preserve horizontal navigation. Do not introduce a persistent vertical sidebar or off-canvas sidebar.
3. Use a restrained graphite/porcelain neutral foundation with Atlantic blue as the primary brand accent.
4. Use green and red only for financial semantics (positive and negative). Do not use them as arbitrary brand decoration.
5. Google Sans remains the primary self-hosted typeface. Use tabular numbers for aligned financial data.
6. No emoji, photography, stock imagery, people photography or generic raster illustrations.
7. Use accurate, purposeful SVG icons and vector artwork only where it improves understanding.
8. Real API and historical data only. Never invent values, price history, volume, snapshots or returns.
9. Preserve existing authentication, authorization, API contracts, business rules and financial calculations.
10. Avoid generic AI dashboard patterns: gradients, glowing cards, glassmorphism, gratuitous donut charts, giant KPI tiles and rainbow palettes.

## 2. Official Visual Direction — Graphite & Atlantic

The Seashell Garnet Afternoon palette is retired as the primary interface color system. It may only remain where a specific existing asset needs a deliberate transition; do not use it for new design work.

### Core palette

| Token | Value | Role |
|---|---|---|
| `--ss-graphite` | `#20292D` | Main brand/text anchor |
| `--ss-atlantic` | `#285F73` | Primary brand accent |
| `--ss-steel` | `#7896A5` | Secondary information/data series |
| `--ss-copper` | `#B77A53` | Restrained secondary emphasis |
| `--ss-porcelain` | `#F4F5F3` | Main light canvas |
| `--ss-white` | `#FFFFFF` | Surfaces |
| `--ss-profit` | `#147A63` | Positive financial state |
| `--ss-loss` | `#B24B50` | Negative financial state |

### Light semantic surfaces

| Token | Starting value |
|---|---|
| `--ss-canvas` | `#F4F5F3` |
| `--ss-surface` | `#FFFFFF` |
| `--ss-surface-muted` | `#ECEFED` |
| `--ss-surface-hover` | `#E8ECEA` |
| `--ss-ink` | `#20292D` |
| `--ss-text-secondary` | `#53636A` |
| `--ss-text-muted` | `#5B6C73` |
| `--ss-border` | `#DCE2E0` |
| `--ss-primary` | `#285F73` |
| `--ss-primary-hover` | `#204D5D` |
| `--ss-primary-tint` | `#E8EFF2` |
| `--ss-profit` | `#147A63` |
| `--ss-profit-tint` | `#E8F2EE` |
| `--ss-loss` | `#B24B50` |
| `--ss-loss-tint` | `#F7EBEB` |

These are initial semantic tokens. Verify actual foreground/background contrast against WCAG AA before implementation is declared complete. The core brand swatches are not guaranteed to be accessible for every text pairing.

### Dark semantic surfaces

Starting values for browser contrast testing:
- Canvas: `#151C1F`
- Surface: `#1D272B`
- Muted surface: `#263237`
- Hover surface: `#2B3940`
- Primary text: `#E8EEF0`
- Secondary text: `#B7C4C9`
- Muted text: `#91A2A9`
- Border: `#34464D`
- Primary accent: `#6FA5B7`
- Profit: `#54B99A`
- Loss: `#E17B80`

Do not mechanically invert the light palette. Confirm contrast for controls, charts, focus states and small metadata.

### Color usage rules

- Atlantic blue is the primary accent for buttons, active navigation, links and primary chart series.
- Graphite is the principal text and structural color.
- Steel supports secondary series and informational context.
- Copper is used sparingly to highlight a secondary series, reference marker or special annotation.
- Profit/loss use semantic green/red only and are accompanied by a sign, label, or icon.
- Neutral gray/blue tones should carry most chart scaffolding.
- Do not assign a unique bright color to every metric or card.
- Do not use gradients, glows, decorative fills or rainbow palettes.
- Use color-blind-aware distinctions such as line patterns, markers, labels and direct values in addition to color.

## 3. Typography

### Primary typeface: Google Sans

Use the official self-hosted Google Sans variable assets already present under `frontend/assets/fonts/`, preserving the SIL Open Font License 1.1 and required notices.

- Do not substitute Inter, Sora, IBM Plex or Product Sans.
- Do not introduce an external Google Fonts runtime dependency.
- Use tabular numbers for currency, prices, quantities, percentages and dates.
- Retain the Bengali glyph coverage needed for the Bangladeshi Taka symbol.
- Check financial values at actual table and mobile sizes.

## 4. Navigation and Shell

- Preserve the two-tier horizontal top navigation established in Stage 1.
- Do not introduce a persistent vertical left sidebar or off-canvas sidebar.
- Utility row includes brand, global company search, notifications, theme and profile.
- Primary route navigation remains horizontal, with lower-frequency destinations under a More menu.
- On mobile, only the navigation strip may scroll horizontally; the document must not.
- Maintain role-gated Admin navigation and the existing shared notification API.

## 5. Iconography and Assets

- Use the existing shared favicon and SVG symbol sprite.
- No emoji or photographic imagery.
- Use consistent outline SVG icons with a 24×24 viewBox, rounded caps/joins and consistent stroke weight.
- Use icon + text labels for navigation and important actions.
- Do not use decorative illustrations to fill empty dashboard space.
- Empty states should primarily use concise copy and a useful next action. Small custom SVG vectors are optional where they add genuine comprehension.

## 6. Data Visualization Philosophy

A chart is selected according to the analytical question. Do not use a default line + doughnut + four KPI cards layout for every page.

Each chart must:
- Have a clear title and explainable purpose.
- State units, currency and period where applicable.
- Use real source data and an explicit aggregation method.
- Include usable tooltips and accessible text/data context.
- Be responsive and work in both themes.
- Avoid decorative gradients, glowing strokes, excessive gridlines, 3D effects and gratuitous animation.
- Never imply live streaming or real-time data when the underlying source is historical or periodically imported.
- Have a proper empty/unavailable state when inputs are missing or too sparse.
- Avoid misleading axes and hidden baselines, especially for financial comparisons.

### Chart grammar

| Analytical question | Preferred visualization | Data requirement / caution |
|---|---|---|
| How is portfolio value changing? | Minimal time-series line with optional benchmark/indexed-return comparison | Dated portfolio valuation snapshots. Do not fabricate missing observations. |
| What holdings or sectors dominate the portfolio? | Treemap, grouped by sector when reliable sector labels exist | Market value/weight by holding. If few items or labels become unreadable, use a sorted horizontal bar chart instead. |
| Which holdings contribute most to gain/loss? | Diverging horizontal bar chart centered at zero | Per-holding realized or unrealized contribution, with metric clearly named. |
| How has an individual security traded? | OHLC candlestick with optional volume pane | Genuine open/high/low/close values; volume only if actually recorded. Close-only history must remain a line chart. |
| How do holdings behave over time? | Small inline sparklines in a table | Enough dated price observations; label them as price history, not portfolio return. |
| How did cash move through a period? | Waterfall chart | Reconciled opening cash, deposits/withdrawals, buys/sells, fees/dividends and closing cash. Do not infer cash flows from incomplete records. |
| When were portfolio returns positive/negative? | Calendar heatmap | Reliable daily or monthly return series derived from valuation snapshots. Do not interpolate gaps as if observed. |
| What was the depth and duration of a decline? | Underwater drawdown area/line below a zero baseline | Consistent historical portfolio value series and a documented peak-to-trough calculation. |
| What does the return distribution look like? | Histogram, optionally box plot | Sufficient valid observations and defined frequency. Show sample count; avoid false precision. |
| How do risk/return metrics compare? | Scatter plot or compact ranked table | Comparable periods, units and clearly defined methodology. Do not use an ornate radar chart by default. |

### Portfolio dashboard recommendations

Keep the dashboard selective:
1. Portfolio value / return summary with a compact sparkline.
2. Main performance time series with a meaningful period control and benchmark only if comparable data exists.
3. Treemap or sorted horizontal bar for composition.
4. Holdings table with small sparklines only for securities with sufficient history.
5. A compact P/L contribution chart only if it adds useful insight.

Do not force a waterfall, calendar heatmap, histogram and risk plot onto the main dashboard. Put those in Analytics or Reports where they answer a deliberate question.

### Company Profile recommendations

- Use candlesticks only when OHLC exists and has valid data quality.
- Put volume in a separate aligned pane only if volume is available and consistently populated.
- If only close prices are available, use a clean line chart.
- Clearly label market-data date/time and source freshness.
- Avoid claiming a current/live price if the source is last imported historical data.

## 7. Visualization Engine Standard

**Proposed standard: Apache ECharts 6.1.0**, subject to the controlled prototype acceptance gate.

Official sources:
- Release: https://github.com/apache/echarts/releases/tag/6.1.0
- Official feature catalogue: https://echarts.apache.org/en/feature.html
- Rendering guidance: https://echarts.apache.org/handbook/en/best-practices/canvas-vs-svg/
- License: Apache License 2.0.

ECharts supports the chart families required by this product, including candlestick, treemap, heatmap, box plot, bar, line and scatter. It supports Canvas and SVG renderers.

### Adoption policy

- Pin exactly `echarts@6.1.0` if approved.
- Self-host a production bundle; no runtime CDN.
- Preserve the Apache 2.0 license and any bundled third-party notices from the actual distribution.
- Do not add a full frontend build pipeline solely to load the library.
- Inspect the existing repository/package-management setup before choosing an acquisition/build path.
- Prefer a minimal/custom bundle if practical, but do not create unnecessary build complexity.
- Use SVG rendering for small/medium, DOM-like charts where it performs well; use Canvas for dense series/heatmaps or where browser testing shows it is more reliable.
- Initialize charts only after their containers have real dimensions.
- Use `ResizeObserver` or an equivalent controlled resize strategy.
- Dispose chart instances when their owning view is removed/replaced; avoid duplicate instances.
- Respect dark/light theme and `prefers-reduced-motion`.
- Do not migrate every Chart.js chart at once.

### Coexistence and migration

- Existing Chart.js functionality must remain available during migration.
- Build a shared ECharts wrapper/helper with standardized theme, currency/number formatters, tooltip, axis, grid and empty-state conventions.
- Prototype at least:
  1. **Implemented (Dashboard):** Portfolio allocation treemap with sorted bar fallback and single-metric sizing consistency (`marketValue` for all rows when complete, otherwise `allocationPercentage` for all rows).
  2. **Implemented (Company Profile):** Company OHLC candlestick + aligned volume pane requiring 100% valid OHLC (`high >= max(open, close)`, `low <= min(open, close)`, `high >= low`); missing volume preserved as `null` gaps distinct from genuine `0`; incomplete OHLC falls back to a close-price line with an explicit metadata badge.
- Future recommendations (Stage 3/4, not yet implemented): P/L contribution diverging bars, holdings sparklines, cash-flow waterfall, calendar heatmap, drawdown chart, return distribution histogram/box plot, and risk/return scatter.
- Compare bundle size, render time, resize behavior, interaction, accessibility and dark-theme legibility.
- Approve ECharts for broader use only after the prototypes pass browser verification.
- If ECharts adds unjustified complexity or fails the acceptance criteria, retain Chart.js and implement only the necessary chart types with a documented decision.

## 8. Component and Motion Rules

- Use neutral surfaces, restrained borders and modest shadows.
- Compact controls: 6–8px radius.
- Standard panels: 10–12px radius.
- Avoid excessive nested cards.
- Hover/focus: 120–160ms.
- Dropdown: 150–190ms.
- Modal: 170–220ms.
- Chart transition: short and state-driven; disable or greatly reduce for reduced-motion preference.
- No bounce, endless shimmer, decorative chart animation or count-up effects that imply market movement.

## 9. Accessibility

- WCAG AA contrast for text and controls.
- Keyboard-accessible chart controls and navigation.
- Visible focus states.
- Text summaries or equivalent data tables for charts where practical.
- Never rely on color alone.
- Responsive tooltips and touch interactions.
- Respect reduced motion.

## 10. Implementation Guardrails

- Preserve the current HTML, CSS and Vanilla JavaScript architecture.
- Preserve API contracts, DTOs, auth, roles, financial calculations and database behavior.
- Keep horizontal navigation.
- Keep Google Sans.
- No emoji, photos, gradients, glassmorphism or generic AI-style visual patterns.
- Do not invent chart data or derive unavailable metrics.
- Do not migrate all charts before the prototype gate is accepted.
- Verify in the real browser at desktop, tablet and mobile viewports.
