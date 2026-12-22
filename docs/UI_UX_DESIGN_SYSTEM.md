# ShareSync UI/UX Design System

**Status:** Stage 1 implemented (Dashboard, Login, Registration)
**Design direction:** Light-first, calm financial workspace with a horizontal top navigation
**Typography:** Official Google Sans variable family (self-hosted, SIL OFL 1.1)
**Frontend:** HTML, CSS, Vanilla JavaScript, Bootstrap 5.3.8, Bootstrap Icons 1.13.1, and Chart.js 4.5.0

---

1. Financial clarity before decoration.
2. A horizontal navigation bar at the top is a defining product preference. Do not replace it with a persistent left sidebar.
3. Consistent behavior and visual language across every page.
4. Dense financial data remains readable, scannable and accessible.
5. Real API data only. Never fabricate market state, transactions, alerts or notifications.
6. No emoji or photographic imagery in the product interface.
7. Vector artwork is permitted only when it genuinely improves comprehension or a meaningful empty/help state.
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

Use the official Google Sans variable font family from the Google Fonts / Google Sans Project source. Google Sans was released under the SIL Open Font License 1.1; use the official font files and include the corresponding license notice in the repository.

- Self-host the required WOFF2 files under the frontend static assets.
- Include the full applicable OFL license text and preserve copyright notices.
- Do not download font files from unofficial redistribution sites.
- Do not confuse Google Sans with Product Sans. Product Sans is a separate typeface and is not the selected asset.
- Use the variable font's supported weight and optical-size axes where available. Test small UI text, tables and headings at actual browser sizes.
- Avoid a runtime dependency on Google Fonts or an external font CDN.

Google Sans should be the primary interface typeface across navigation, controls, headings, body copy, labels and financial values. Use tabular numeric formatting (for example, `font-variant-numeric: tabular-nums`) for aligned financial figures. A secondary monospace font is not required for ordinary financial values.

## Layout and navigation

### Desktop: horizontal top navigation is mandatory

Keep the horizontal top navigation pattern already present in the application.

The shell should use:
1. A compact top utility/header row for the ShareSync brand, global company search, notifications, theme control and account menu.
2. A horizontal primary navigation row directly beneath or integrated with that header, containing the main application destinations.
3. The page content below the navigation.

Do not introduce a persistent vertical left sidebar. Do not convert the application into a sidebar-first dashboard.

Navigation may use a compact `More` menu for lower-frequency destinations, but the primary navigation must remain horizontal and easy to scan. Use a restrained active state, clear hover/focus behavior and consistent icon alignment. Do not use colored vertical bars or oversized pill backgrounds.

### Tablet and mobile

Preserve the horizontal navigation model:
- Allow deliberate horizontal scrolling when the available width is constrained.
- Keep navigation labels legible and touch targets comfortable.
- Keep the active destination visible or provide a clear way to reveal it.
- A compact overflow/`More` menu may hold secondary destinations.
- Do not switch to a persistent or off-canvas vertical sidebar.
- Keep the brand, search access and account controls usable at narrow widths.
- Prevent whole-page horizontal overflow; only the navigation strip itself may scroll.

### Spacing

- Top utility/header row: approximately 64px.
- Horizontal navigation row: approximately 48–54px.
- Use a 4px base spacing rhythm: 4, 8, 12, 16, 20, 24, 32, 40, 48.
- Content width and gutters adapt to viewport; avoid unnecessarily wide reading columns.

## 4. Spacing, Radius & Elevation
- **Spacing rhythm (4px base):** `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48px`
- **Radii:** `--ss-radius-sm: 6px` (buttons, inputs, nav items), `--ss-radius-md: 10px` (dropdowns), `--ss-radius-lg: 12px` (panels, KPI strip, auth card, modals), `--ss-radius-pill: 999px` (status badges)
- **Elevation:** Structural 1px borders first; subtle shadows (`--ss-shadow-xs`, `--ss-shadow-sm`, `--ss-shadow-md`) reserved for panels, auth card, dropdowns, and modals.

- Compact controls: 6–8px radius.
- Standard panels: 10–12px radius.
- Large modal surfaces: 12–14px radius.
- Pills reserved for statuses and compact filters.
- Structural borders take priority over shadows.
- Shadows are subtle, short-range and used to establish layering, not decoration.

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
- Primary, secondary, quiet and icon buttons.
- Text fields, selects, validation and disabled states.
- Panels, KPI summaries and data sections.
- Tables with aligned financial columns and responsive fallbacks.
- Tabs, segmented controls and filters.
- Status badges and semantic alerts.
- Dropdowns, modals, toasts and drawers where needed for specific interactions.
- Loading, empty and error states.
- Chart wrappers, legends and tooltips.

---

## Charts and financial data

- Remove decorative gradients from charts.
- Use consistent solid series colors and restrained alpha fills only when helpful.
- Preserve existing data, labels, formulas, tooltips, ranges and API bindings.
- Ensure dark/light contrast and responsive sizing.
- Values use consistent currency, sign, precision and tabular alignment.
- Never animate financial values in a way that could imply live market changes.
- Use a restrained and semantically consistent chart palette, not a rainbow.

## Motion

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

## Implementation guardrails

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
