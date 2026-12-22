# ShareSync UI/UX Design System

**Status:** Stage 1 implemented (Dashboard, Login, Registration)
**Design direction:** Light-first, calm financial workspace with a horizontal top navigation
**Typography:** Official Google Sans variable family (self-hosted, SIL OFL 1.1)
**Frontend:** HTML, CSS, Vanilla JavaScript, Bootstrap 5.3.8, Bootstrap Icons 1.13.1, and Chart.js 4.5.0

---

1. Financial clarity before decoration.
2. Keep the horizontal application navigation at the top. Do not introduce a persistent vertical sidebar.
3. Use a distinctive, expressive color identity without turning data-heavy screens into rainbow dashboards.
4. Real API data only. Never fabricate market state, transactions, alerts or notifications.
5. No emoji anywhere in the product interface or visual assets.
6. No photographic imagery, stock photos, people photography or photorealistic illustrations.
7. Use purpose-built SVG vector icons for navigation and functional controls. Illustrations are optional and only appropriate when they improve comprehension.
8. Preserve existing authentication, authorization, API contracts, calculations and workflows.
9. Prefer reusable primitives and centralized tokens over page-specific overrides.

---

## 2. Color System (Light & Dark Tokens)

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--ss-canvas` | `#F7F6F2` | `#111614` | Main application canvas |
| `--ss-surface` | `#FFFFFF` | `#18201C` | Primary panels, cards, inputs, sidebar, topbar |
| `--ss-surface-muted` | `#F0F1EC` | `#1F2924` | Secondary surface, search input, timeframe track |
| `--ss-surface-hover` | `#F4F5F0` | `#24302A` | Table row & list item hover |
| `--ss-ink` | `#202923` | `#EEF2EE` | Primary text |
| `--ss-text-secondary` | `#5D6A63` | `#A9B5AE` | Supporting text & labels |
| `--ss-text-muted` | `#6C7870` | `#8E9C94` | Metadata, table headers (adjusted for WCAG AA ≥ 4.5:1) |
| `--ss-border` | `#E2E6DF` | `#2A3630` | Structural borders & dividers |
| `--ss-border-strong` | `#CBD2C7` | `#3B4B43` | Form control borders, hover outlines |
| `--ss-forest` | `#1E4D3B` | `#3E8B6B` | Primary brand action |
| `--ss-forest-hover` | `#173E30` | `#4B9D7B` | Primary brand hover |
| `--ss-forest-tint` | `#E8F0EB` | `#1B3329` | Active navigation & subtle brand tint |
| `--ss-teal` | `#2B5B6C` | `#5B9BB0` | Secondary accent (buy activity, charts) |
| `--ss-teal-tint` | `#EAF0F2` | `#1B2E36` | Secondary accent tint |
| `--ss-profit` | `#168052` | `#38B980` | Positive financial return (always paired with sign/icon) |
| `--ss-profit-tint` | `#E6F4ED` | `#163226` | Positive surface tint |
| `--ss-loss` | `#B64B46` | `#E1706A` | Negative financial return / validation error |
| `--ss-loss-tint` | `#F9EAE9` | `#382020` | Negative surface tint |
| `--ss-warning` | `#8A6427` | `#D6AA57` | Warning state |
| `--ss-warning-tint` | `#F7F0E2` | `#332A18` | Warning surface tint |

Legacy `--color-*` aliases are mapped in `tokens.css` so shared JS helpers and Bootstrap components remain compatible during staged migration.

---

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

## 4. Spacing, Radius & Elevation
- **Spacing rhythm (4px base):** `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48px`
- **Radii:** `--ss-radius-sm: 6px` (buttons, inputs, nav items), `--ss-radius-md: 10px` (dropdowns), `--ss-radius-lg: 12px` (panels, KPI strip, auth card, modals), `--ss-radius-pill: 999px` (status badges)
- **Elevation:** Structural 1px borders first; subtle shadows (`--ss-shadow-xs`, `--ss-shadow-sm`, `--ss-shadow-md`) reserved for panels, auth card, dropdowns, and modals.

- Compact controls: 6–8px radius.
- Standard panels: 10–12px radius.
- Large modal surfaces: 12–14px radius.
- Pills reserved for statuses and compact filters.
- Structural borders take priority over shadows.
- Shadows are subtle and used to establish layering, not as decoration.

## Icons, illustrations and imagery

- No emoji anywhere in the product UI, navigation, notifications, empty states, charts, buttons, labels, placeholders or illustrations.
- No photos, stock photography, people photography, photo-realistic images, or generic raster illustrations.
- Use the existing Bootstrap Icons consistently for interface icons unless a justified, consistent SVG icon replacement is approved.
- Custom SVG vector artwork is permitted only where it improves understanding or creates a useful empty/help state.
- Vector illustrations should be minimal, geometric, brand-aligned, accessible and built from the approved palette.
- Do not use decorative illustrations in data-dense dashboard areas merely to fill space.
- Prefer an icon, concise copy and an actionable empty state over a large illustration.
- Never use emoji as an image-generation or icon substitute.

---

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

---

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

- Easing: `cubic-bezier(0.2, 0.0, 0.15, 1)`
- Respects `prefers-reduced-motion` (`motion.css` + Chart.js animation toggle).
- Keyboard accessible skip link, `:focus-visible` outlines, `role="region" tabindex="0"` table wrappers, `aria-expanded` / `aria-pressed` / `aria-label` on controls, semantic `<th scope="col">`.
- Color is never the sole indicator of profit/loss (`+`/`-` signs and arrow icons accompany values).

---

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
- Self-hosted WOFF2 files in `frontend/assets/fonts/` (`google-sans-latin-var.woff2`, `google-sans-bengali-var.woff2` for native `৳` Taka glyphs, and `OFL.txt` license).
- Entry point stylesheet: `frontend/css/sharesync-ui.css` importing modular `frontend/css/design-system/*.css` (`tokens`, `typography`, `base`, `layout`, `navigation`, `components`, `forms`, `tables`, `charts`, `motion`, `utilities`) plus page styles `frontend/css/pages/dashboard.css` and `frontend/css/pages/auth.css`.
- Legacy `frontend/css/style.css` remains untouched for the 15 unmigrated pages.
- Real notifications panel in `frontend/js/shell.js` connects to `GET /api/notifications/summary?limit=10`, `PATCH /api/notifications/{id}/read`, and `PATCH /api/notifications/read-all` (falling back to an honest empty state when zero items exist).
- Light theme is the default for new users (`sharesync_theme` falls back to `"light"` while preserving saved `"dark"` / `"system"` preferences).
