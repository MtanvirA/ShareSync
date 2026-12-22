# ShareSync UI/UX Design System

**Status:** Product direction confirmed; favicon and SVG navigation sprite scaffolded; Stage 1 page integration pending  
**Visual theme:** Seashell Garnet Afternoon  
**Navigation:** Horizontal top navigation (confirmed; no left sidebar)  
**Typography:** Google Sans  
**Frontend:** HTML, CSS, Vanilla JavaScript, Bootstrap 5 and Chart.js

## 1. Product principles

1. Financial clarity before decoration.
2. Keep the horizontal application navigation at the top. Do not introduce a persistent vertical sidebar.
3. Use a distinctive, expressive color identity without turning data-heavy screens into rainbow dashboards.
4. Real API data only. Never fabricate market state, transactions, alerts or notifications.
5. No emoji anywhere in the product interface or visual assets.
6. No photographic imagery, stock photos, people photography or photorealistic illustrations.
7. Use purpose-built SVG vector icons for navigation and functional controls. Illustrations are optional and only appropriate when they improve comprehension.
8. Preserve existing authentication, authorization, API contracts, calculations and workflows.
9. Prefer reusable primitives and centralized tokens over page-specific overrides.

## 2. Brand palette: Seashell Garnet Afternoon

The supplied palette image contains six colored swatches. Pixel inspection confirms that the upper-middle swatch is coral pink (approximately `#F96E81`), although its printed label says `#30525C`. The label is inconsistent with the rendered swatch. The design uses the visible coral as an accent and retains `#30525C` as the deep structural color.

### Core colors and roles

| Token | Value | Role |
|---|---|---|
| `--ss-deep-harbor` | `#30525C` | Primary text, dark structural surfaces, high-contrast icon strokes |
| `--ss-lagoon` | `#09A1A1` | Main brand color, active navigation, chart series, selected states |
| `--ss-lagoon-action` | `#087F80` | Darker accessible brand action for buttons and links |
| `--ss-steel-blue` | `#5484A4` | Secondary accent, secondary chart series, informational states |
| `--ss-mist-blue` | `#ACC0D3` | Muted surface, selected/disabled context, chart support |
| `--ss-dusty-rose` | `#D396A6` | Supporting accent and secondary chart series |
| `--ss-seashell` | `#F6C992` | Warm highlights, selected filters and warning surfaces |
| `--ss-garnet-coral` | `#F96E81` | Noticeable accent, alert/negative visual accent; not small text on white |

### Neutral foundation

| Token | Value | Role |
|---|---|---|
| `--ss-canvas` | `#FAF9F6` | Main light app background |
| `--ss-surface` | `#FFFFFF` | Panels and controls |
| `--ss-surface-muted` | `#F3F1EC` | Quiet secondary surface |
| `--ss-border` | `#E5E2DA` | Structural borders |
| `--ss-text` | `#30525C` | Primary text |
| `--ss-text-secondary` | `#526A70` | Secondary text |
| `--ss-text-muted` | `#718489` | Metadata |

### Usage and contrast rules

- Lagoon `#09A1A1` is the signature brand accent. Use the darker `#087F80` variant for normal-size text on light surfaces and primary action backgrounds.
- Deep Harbor `#30525C` is the principal text and structural color. Use it for headings, navigation text, outlines and high-contrast icon strokes.
- Steel Blue `#5484A4` is the secondary accent. Use it selectively, not as a second primary brand.
- Mist Blue, Dusty Rose and Seashell are generally low-intensity surfaces, chart categories, borders or decorative accents. Do not use them for small text on white.
- Garnet Coral `#F96E81` is for accents and visual indicators; use a darker tested garnet text token when text contrast is required.
- Never use color alone to communicate profit/loss, warning, selection or error.
- Validate actual color combinations against WCAG AA. The supplied palette is a brand source, not a guarantee that every foreground/background pairing is accessible.
- Use no more than a small, consistent subset of accent colors in one chart. Never use every palette color merely because it is available.

### Dark theme

Design a complementary deep teal/charcoal theme rather than inverting the light palette.

Suggested starting surfaces:
- App canvas: `#17282D`
- Main surface: `#20363C`
- Elevated surface: `#29434A`
- Border: `#3D5960`
- Primary text: `#F5F5F0`
- Secondary text: `#C1CFCD`

Use Lagoon, Steel Blue, muted Coral and Seashell carefully for selected states and charts. Verify contrast for all text, badges, controls and focus indicators.

## 3. Typography

### Primary typeface: Google Sans

Use the official Google Sans variable font family from the Google Sans Project / Google Fonts source.

- Official project: https://github.com/googlefonts/googlesans
- Google Fonts family/license directory: https://github.com/google/fonts/tree/main/ofl/googlesans
- License: SIL Open Font License 1.1.
- Obtain official Roman WOFF2 variable assets (and italic only if actually needed).
- Include the exact applicable OFL license and copyright notices.
- Do not download from unofficial redistribution sites.
- Do not confuse Google Sans with Product Sans.
- Self-host font assets under the frontend static directory. No runtime Google Fonts CDN.
- Use tabular numbers for financial values.
- Keep the font's supported axes intact where practical; test the optical sizing/weight range in browser.

Google Sans is the primary face for navigation, labels, headings, forms, tables and financial values. A secondary monospace family is optional only for technical identifiers where it demonstrably improves scanning; it is not the primary financial number face.

## 4. Layout and navigation

### Horizontal navigation is mandatory

The current horizontal navigation pattern is a confirmed product-owner preference. Do not add a vertical left sidebar, collapsed icon rail or off-canvas sidebar.

Preferred shell:
1. Compact utility/header row with ShareSync brand, global company search, notifications, theme control and account menu.
2. Horizontal primary navigation directly beneath or integrated with the header.
3. Page content below.

Navigation groups:
- Workspace: Overview, Portfolio, Transactions, Watchlist, Companies.
- Analysis: Analytics, Investment Intelligence, Goals, Simulator, Reports.
- Insights: Dividends, Alerts, Learning Center.
- Account: Activity, Settings.
- Administration: Admin Control, displayed only under existing role rules.

Use a More menu for lower-frequency destinations instead of cramming every route into a crowded row. Keep navigation labels readable, active state obvious, and interactions consistent.

### Tablet and mobile

Preserve the horizontal navigation model:
- Deliberate horizontal scrolling of the nav strip when needed.
- A compact More/overflow menu for secondary routes.
- Keep active route visible or provide a simple way to reveal it.
- Comfortable touch targets and keyboard focus.
- Do not switch to a persistent or off-canvas vertical sidebar.
- Prevent whole-page horizontal overflow; only the nav strip itself may scroll.

## 5. Favicon and vector icon system

### One shared browser favicon

Create one accurate ShareSync brand favicon in SVG format. The same favicon should be used consistently on every HTML page. A favicon is the site's brand identifier and is normally shared across all pages; it should not change to a different unrelated image for every browser tab.

The brand mark should be custom, recognizable at 16px and 32px, and derived from ShareSync's identity (connected portfolio/data paths or an abstract S/link motif). It should use the Deep Harbor and Lagoon palette, with at most one small supporting Seashell or Coral detail.

Deliver:
- `frontend/favicon.svg`
- An appropriate favicon link in every page head.
- Optional PNG/ICO fallbacks only when they add real browser compatibility value.

### Distinct SVG navigation icons

A starter SVG sprite has been created at `frontend/assets/icons/sharesync-icons.svg`. It contains semantic symbols for the main pages and shared controls. A standalone brand favicon has been created at `frontend/favicon.svg`. Stage 1 must integrate and browser-test both assets rather than recreating them without reason.

Each navigation destination gets its own semantically accurate SVG icon, using one consistent visual system:
- 24×24 viewBox.
- Consistent stroke width (approximately 1.75–1.9).
- Rounded caps and joins.
- Simple geometry that remains legible at 16–20px.
- Use `currentColor` when SVG is inline or included through a same-origin SVG sprite.
- No emoji, emoji-like faces or decorative glyphs.
- Icons must be understandable, not merely ornamental.

Suggested icon semantics:
- Overview: dashboard grid / overview.
- Portfolio: portfolio case or organized holdings.
- Transactions: opposing horizontal arrows / ledger movement.
- Analytics: line chart with axes.
- Watchlist: bookmark.
- Companies: office/building.
- Investment Intelligence: compass / analytical target.
- Goals: target.
- Simulator: controls/sliders or calculator.
- Reports: document with chart.
- Dividends: coin/receipt.
- Alerts: bell.
- Learning Center: open book.
- Activity: clock/history.
- Settings: sliders/cog.
- Admin: shield/check.
- Login: sign-in arrow.
- Registration: user-plus.

Use the existing same-origin SVG sprite with `<svg class="ss-icon" aria-hidden="true"><use href="assets/icons/sharesync-icons.svg#overview"></use></svg>` as the preferred implementation. Define the size, stroke, fill and currentColor behavior in shared CSS. Verify external `<use>` behavior in actual supported browsers. Inline SVGs are acceptable where a page-specific graphic requires them. Avoid a different icon family or style on each page.

## 6. Shape, borders and elevation

- Compact controls: 6–8px radius.
- Standard panels: 10–12px radius.
- Large modal surfaces: 12–14px radius.
- Pills reserved for statuses and compact filters.
- Structural borders take priority over shadows.
- Shadows are subtle and used to establish layering, not as decoration.

## 7. Components

Build reusable styles for:
- Brand/header and horizontal navigation.
- Global company search and results.
- Notification and profile dropdowns.
- Theme control.
- Page headers and action groups.
- KPI / metric presentation.
- Panels and section headers.
- Financial data tables.
- Filters and segmented controls.
- Status badges and semantic alerts.
- Modals, toasts and contextual drawers.
- Loading, empty and error states.
- Chart wrappers, legends and tooltips.
- Consistent SVG icon usage.

Do not force every content region into a separate card.

## 8. Charts and financial data

- Remove decorative gradients from charts.
- Use a consistent, restrained palette drawn from Lagoon, Steel Blue, Dusty Rose, Coral and other approved hues where contrast permits.
- Preserve existing data, labels, formulas, tooltips, ranges and API bindings.
- Ensure dark/light contrast and responsive sizing.
- Values use consistent currency, sign, precision and tabular alignment.
- Never animate financial values in a way that could imply live market changes.

## 9. Motion

Motion communicates state and feedback only.

| Interaction | Target |
|---|---:|
| Hover/focus | 120–160ms |
| Button press | 100–140ms |
| Dropdown | 150–190ms |
| Modal | 170–220ms |
| Navigation transitions | 140–200ms |
| Page entrance | 160–220ms |
| Chart entrance | 400–650ms |

Prefer opacity and transform. Respect `prefers-reduced-motion`. No bounce, decorative loops, large translations or endless shimmer.

## 10. Accessibility

- Semantic HTML and accessible names.
- Keyboard navigation and visible focus rings.
- WCAG AA contrast for normal text and controls.
- Proper labels and error association.
- Touch targets sized for mobile.
- Reduced-motion support.
- Charts need text summaries or equivalent accessible data context.
- Never rely on color alone for financial status.
- Horizontal navigation must support keyboard traversal and visible focus.

## 11. Implementation guardrails

- Preserve the current frontend stack.
- Preserve existing DOM IDs and JavaScript integration points unless migrated with a tested equivalent.
- Do not alter backend APIs, DTOs, business logic, financial calculations or authorization.
- No decorative gradients, glassmorphism, heavy blur, neon, generic AI dashboard patterns, vertical sidebar, emoji or photos.
- Do not add dependencies unless the benefit is documented and the version is pinned.
- Verify the real application in browser at desktop, tablet and mobile viewports.
