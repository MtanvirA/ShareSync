# ShareSync UI/UX Redesign Plan

**Branch:** `feature/sharesync-saas-ui`  
**Base application branch:** `mysql-version`  
**Frontend delivery:** ASP.NET Core serves static HTML from `frontend/` using `UseStaticFiles`.

## 1. Confirmed Product Direction

The product owner approved the following design direction after reviewing the first palette and dashboard approach:

- **Visual identity:** Graphite & Atlantic.
- **Typography:** Official self-hosted Google Sans, SIL OFL 1.1.
- **Navigation:** Two-tier horizontal top navigation. No persistent vertical sidebar.
- **Imagery:** No emoji, photography, stock images, people photography or generic raster illustration.
- **Visual assets:** Purposeful custom SVG favicon and consistent semantic SVG icons.
- **Data visualization:** Analytical chart types selected by the question and available data. Apache ECharts 6.1.0 is proposed as the standard engine after a controlled prototype gate.
- **Style restrictions:** No decorative gradients, glassmorphism, glowing cards, gratuitous chart fills, rainbow palettes or generic AI dashboard patterns.

The previously proposed Seashell Garnet Afternoon palette is retired as the primary design system.

Read `docs/UI_UX_DESIGN_SYSTEM.md` for semantic tokens, chart grammar, rendering policy and implementation guardrails.

## 2. Graphite & Atlantic Palette

| Color | HEX | Role |
|---|---|---|
| Graphite | `#20292D` | Main text/brand anchor |
| Atlantic | `#285F73` | Primary brand accent |
| Steel | `#7896A5` | Secondary accent/data series |
| Copper | `#B77A53` | Restrained highlight |
| Porcelain | `#F4F5F3` | Main light canvas |
| White | `#FFFFFF` | Surface |
| Profit | `#147A63` | Positive financial state |
| Loss | `#B24B50` | Negative financial state |

Use neutral surfaces for most of the UI. Green and red are reserved for financial semantics. Verify contrast and create a complementary dark theme.

## 3. Existing Frontend Inventory

18 HTML pages:
- Overview: `index.html`
- Portfolio: `portfolio.html`
- Transactions: `transactions.html`
- Analytics: `analytics.html`
- Watchlist: `watchlist.html`
- Company Profile: `company.html`
- Dividends: `dividends.html`
- Goals: `goals.html`
- Reports: `reports.html`
- Investment Intelligence: `investment-intelligence.html`
- Simulator: `simulator.html`
- Learning Center: `learning-center.html`
- Activity: `activity.html`
- Alerts: `alerts.html`
- Settings: `settings.html`
- Admin: `admin.html`
- Login: `login.html`
- Registration: `register.html`

Current frontend uses HTML, CSS, Vanilla JavaScript, Bootstrap 5 and Chart.js. The static hosting model does not have server-side Razor layout inheritance.

## 4. Completed Stage 1 Foundation

Stage 1 was reported by Antigravity as implemented and browser-verified:
- Dashboard reference page redesigned.
- Login and Registration redesigned.
- Google Sans self-hosted.
- Horizontal top navigation.
- SVG favicon linked across 18 pages.
- SVG navigation sprite.
- Light/dark theme.
- New design-system CSS modules.
- Real notification API integration.
- Browser checks at 1440×900, 1366×768, 1024×768, 768×1024 and 390×844.

The current branch must be rechecked before any further work. Do not assume a commit or push succeeded until the remote branch is inspected.

### Stage 2 Core Investing Pages Migrated

- `portfolio.html`, `transactions.html`, `watchlist.html`, and `company.html` have been migrated off legacy `css/style.css` onto the shared two-tier horizontal shell (`css/sharesync-ui.css` + dedicated `css/pages/{portfolio,transactions,watchlist,company}.css` stylesheets).
- All existing DOM IDs, API integrations, 4-step CSV import wizard, forms, modals, filters, sorting, pagination, and charts are preserved and browser-verified across 5 viewports.

### Graphite & Atlantic + ECharts 6.1.0 Visual System Revision

- Replaced Seashell Garnet Afternoon tokens in `frontend/css/design-system/tokens.css`, `frontend/favicon.svg`, and Chart.js configs in `frontend/js/app.js` with **Graphite & Atlantic** light/dark semantic tokens (including WCAG AA muted text `#5B6C73` in light mode and `#6FA5B7` high-contrast accent in dark mode).
- Self-hosted **Apache ECharts 6.1.0** (`frontend/assets/vendor/echarts/echarts.min.js`, `1,121,883` bytes raw, Apache 2.0 `LICENSE` + `NOTICE`).
- Created reusable visualization modules in `frontend/js/charts/` (`echarts-theme.js`, `chart-formatters.js`, `chart-lifecycle.js`, `portfolio-charts.js`, `market-charts.js`).
- Implemented both real-data prototypes: **Portfolio Allocation Treemap + Sorted Horizontal Bar toggle** on `index.html`, and **Company OHLC Candlestick + Volume** on `company.html` (`84,561 / 84,561` DB rows have genuine OHLC; `81,858` have volume).
- Fixed Bootstrap `.btn-primary` override (`Record BUY` now uses Atlantic `#285F73`) and added `appearance: none` custom SVG chevron styling on `<select>` controls.

## 5. New Visualization System Workstream

Before continuing broad page migration, conduct a focused visualization-system prototype.

### Proposed engine

Apache ECharts 6.1.0, Apache License 2.0:
- https://github.com/apache/echarts/releases/tag/6.1.0
- https://echarts.apache.org/en/feature.html
- https://echarts.apache.org/handbook/en/best-practices/canvas-vs-svg/

ECharts is not yet an unconditional mandate. Approve it only if the prototype demonstrates a clear advantage over the current Chart.js implementation and can be self-hosted without an unnecessary build-system expansion.

### Prototype charts

1. **Portfolio allocation treemap:** Size by market value. Group by sector only when sector data is reliable. Provide sorted bar fallback for few items or poor readability.
2. **Company OHLC candlestick:** Use true OHLC data only. Add volume only if volume data exists. If the current endpoint provides close-only history, prototype a clean close-price line and report the missing OHLC capability. Do not manufacture open/high/low values.
3. Optional small holdings sparkline: use only if each security has enough dated observations.

### Shared chart design

- Neutral chart canvas.
- Graphite/Atlantic base.
- Steel secondary series.
- Copper sparingly for reference/annotation.
- Profit/loss semantic colors only when the series represents actual positive/negative financial outcomes.
- Thin strokes and restrained axes.
- Direct labels where they improve scanning.
- No gradients, glow, 3D effects, rainbow palettes or excessive gridlines.
- Tooltips show correct currency, units, period and data freshness.
- Accessibility text/table alternative.
- Reduced-motion support.
- Correct dark and light themes.

### Data integrity rules

Never use a visualization unless its inputs exist and its calculation is documented.

Specific requirements:
- Treemap: use real holding market value/portfolio weight.
- Candlestick: require genuine OHLC observations.
- Volume: require genuine volume series.
- Cash-flow waterfall: require reconciled cash-flow categories.
- Calendar heatmap: require actual daily/monthly portfolio return observations; do not interpolate missing history as observed.
- Drawdown chart: require reliable time-series portfolio valuations and a documented peak-to-trough calculation.
- Return distribution: require a sufficient sample and visible observation count.
- P/L contribution: use actual per-holding contributions and label realized/unrealized scope correctly.

## 6. Page Migration Stages

### Stage 2: Core investing and market research — Completed & Accepted
- `portfolio.html`
- `transactions.html`
- `watchlist.html`
- `company.html`

All four pages are migrated onto the Graphite & Atlantic design system (`css/sharesync-ui.css` + dedicated page stylesheets), horizontal navigation, self-hosted Google Sans, and hardened ECharts 6.1.0 visualization modules (strict 100% OHLC validation, null-vs-zero volume integrity, and single-metric treemap sizing). All existing forms, filters, sorting, pagination, CSV import, price history, transaction behavior, and API contracts are preserved.

### Stage 3.1: Analytics & Investment Intelligence — Implemented
- `analytics.html` (with `css/pages/analytics.css` & `js/charts/analytics-charts.js`): migrated to Graphite & Atlantic two-tier horizontal shell; added ECharts **Sector Allocation Treemap/Bars**, **Unrealized P/L Contribution Diverging Bars** centered at `৳0`, and **Company Asset Allocation Sorted Bars**; removed Chart.js gradient from Historical Performance and updated Benchmark Comparison to Atlantic/Copper.
- `investment-intelligence.html` (with `css/pages/investment-intelligence.css` & updated `js/investment-intelligence.js`): migrated to Graphite & Atlantic shell, removed hardcoded fake notifications & glowing score-ring shadow, replaced Chart.js tabs with ECharts **Price History**, **Moving Averages (SMA 50/200)**, and **Underwater Drawdown** charts with `shown.bs.tab` resize handling.

### Stage 3.2+: Remaining Analytics & Supporting Pages
- Goals (`goals.html`)
- Simulator (`simulator.html`)
- Reports (`reports.html`)

### Stage 4: Supporting/account workflows
- Dividends
- Learning Center
- Activity
- Alerts
- Settings
- Admin

### Stage 5: Global QA
- All 18 routes.
- Light/dark theme.
- Responsive behavior.
- Navigation.
- Accessibility.
- Financial formatting.
- Chart correctness.
- Console/network issues.
- Performance.
- Real API data.

## 7. Shared Shell and Technical Constraints

- Keep the horizontal top navigation.
- No vertical sidebar.
- Preserve the static-file serving model.
- Preserve Google Sans and license.
- Reuse shared favicon/SVG sprite.
- Shared shell changes must not introduce script initialization races.
- Preserve page-specific DOM IDs, auth, roles and navigation behavior.
- Keep existing Chart.js until a particular chart has been migrated and verified.
- Do not duplicate chart instances or event listeners.
- Dispose chart instances when replaced.
- Reflow charts when their container dimensions change.

## 8. Acceptance Viewports

- 1440×900
- 1366×768
- 1024×768
- 768×1024
- 390×844

The document must not overflow horizontally. The horizontal nav strip may scroll internally on narrow viewports.

## 9. Git Workflow

- Work on `feature/sharesync-saas-ui`.
- Verify latest remote HEAD before editing.
- Preserve uncommitted work.
- Keep `mysql-version` and `main` untouched.
- Use focused commits.
- Do not stage secrets, local config, historical DSE data, academic proposal or private screenshots.
- Verify actual remote state and CI before claiming completion.

## 10. Release-Quality Principle

The aim is a serious financial research and portfolio workspace, not a dashboard assembled from generic UI cards.

Use the right representation for the financial question, keep the interface quiet, and let the data carry the visual weight.
