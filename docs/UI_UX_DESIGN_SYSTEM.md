# ShareSync UI/UX Design System

**Status:** Stage 1 complete — **Seashell Garnet Afternoon**
**Design direction:** Calm, warm financial workspace with horizontal top navigation
**Typography:** Official Google Sans variable family (self-hosted, SIL OFL 1.1)
**Frontend:** HTML5, CSS3, Vanilla JavaScript, Bootstrap 5.3.8, and Chart.js 4.5.0

---

## 1. Product Principles
1. Financial clarity before decoration — solid colors, crisp borders, subtle short-range shadows, zero gradients or glassmorphism.
2. Horizontal top navigation is mandatory across desktop, tablet, and mobile. Do not introduce a vertical left sidebar or off-canvas sidebar.
3. Self-hosted official Google Sans with `font-variant-numeric: tabular-nums` for aligned financial data.
4. Custom vector SVG sprite (`frontend/assets/icons/sharesync-icons.svg`) for navigation destinations and one shared branded SVG favicon (`frontend/favicon.svg`) across all 18 HTML pages.
5. Zero emoji, stock photos, people photography, or generic raster illustrations.
6. Real API data only (including `/api/notifications/summary` — no hardcoded sample notifications).

---

## 2. Official Color System — Seashell Garnet Afternoon

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--ss-canvas` | `#FAF9F6` | `#10191C` | Warm Canvas background |
| `--ss-surface` | `#FFFFFF` | `#162328` | Panels, header, inputs |
| `--ss-surface-muted` | `#F2F4F5` | `#1E2E34` | Secondary surface, search input |
| `--ss-surface-hover` | `#EEF2F5` | `#24363D` | Row/item hover |
| `--ss-harbor` | `#30525C` | `#30525C` | Brand Deep Harbor base |
| `--ss-lagoon` | `#09A1A1` | `#24C4C4` | Lagoon accent (active nav in dark mode) |
| `--ss-primary` | `#087F80` | `#0A8C8D` | Accessible Lagoon primary action & links (≥ 4.8:1 with white) |
| `--ss-primary-hover` | `#066869` | `#0DA3A4` | Primary hover |
| `--ss-primary-tint` | `#E6F4F4` | `#143235` | Active navigation tint |
| `--ss-steel` | `#5484A4` | `#7AA9C8` | Steel Blue secondary accent |
| `--ss-steel-tint` | `#EBF2F7` | `#192B36` | Steel Blue tint (buy activity) |
| `--ss-seashell` | `#F6C992` | `#F6C992` | Seashell warm accent |
| `--ss-coral` | `#F96E81` | `#F96E81` | Garnet Coral accent |
| `--ss-dusty-rose` | `#D396A6` | `#D396A6` | Dusty Rose chart/secondary accent |
| `--ss-mist` | `#ACC0D3` | `#3C5661` | Mist Blue strong border |
| `--ss-ink` | `#1D3138` | `#EDF3F5` | Primary text (> 12:1 on light surface) |
| `--ss-text-secondary` | `#48636D` | `#AFC2CA` | Secondary text (> 6.1:1) |
| `--ss-text-muted` | `#5F7680` | `#8FA6B0` | Metadata & headers (≥ 4.7:1) |
| `--ss-border` | `#DCE4EB` | `#2A3F47` | Structural borders |
| `--ss-profit` | `#0D7A66` | `#2BC09D` | Positive financial state (paired with sign/icon) |
| `--ss-loss` | `#A53E53` | `#F98494` | Negative financial state / Garnet accessible text |
| `--ss-warning` | `#8C5E22` | `#F6C992` | Warning state |

Chart palette (sector donut): `["#30525C", "#09A1A1", "#5484A4", "#F6C992", "#F96E81", "#D396A6", "#ACC0D3", "#087F80", "#A53E53"]`.
Performance line chart uses solid strokes (`#0D7A66` / `#A53E53` light; `#2BC09D` / `#F96E81` dark) with restrained alpha fills (`0.08`/`0.10`) and zero canvas linear gradients.

---

## 3. Typography & Vector Assets
- **Fonts (`frontend/assets/fonts/`):** `google-sans-latin-var.woff2`, `google-sans-bengali-var.woff2` (native `৳` Taka glyphs), and official SIL OFL 1.1 `OFL.txt`.
- **Shared Favicon (`frontend/favicon.svg`):** Linked across all **18 HTML pages** (`<link rel="icon" type="image/svg+xml" href="favicon.svg" />`). Connected-data `S` motif on Deep Harbor (`#30525C`) with Seashell (`#F6C992`), Lagoon (`#09A1A1`), and Garnet Coral (`#F96E81`) accents.
- **Navigation Sprite (`frontend/assets/icons/sharesync-icons.svg`):** 24×24 `viewBox`, consistent rounded stroke, `currentColor`, rendered via external `<svg class="ss-icon"><use href="assets/icons/sharesync-icons.svg#<id>"></use></svg>`. Slider thumb fills use `var(--ss-surface, #FFFFFF)` for dark-mode fidelity.

---

## 4. Navigation & CSS Architecture
- **Entry point:** `frontend/css/sharesync-ui.css` importing `design-system/{tokens,typography,base,layout,navigation,components,forms,tables,charts,motion,utilities}.css`.
- **Page styles:** `frontend/css/pages/{dashboard,auth,portfolio,transactions,watchlist,company}.css`.
- **Stage 2 shared primitives added:** `.form-hidden`, `.close-form-button`, `.metric-list`/`.metric-row`, `.activity-list`/`.activity-item`/`.activity-icon`, `.input-with-prefix`, `.form-actions`, `.positive-value`/`.negative-value`.
- **Legacy stylesheet:** `frontend/css/style.css` kept untouched for the 11 unmigrated pages.
- **Two-tier horizontal header:**
  - Row 1 (`.ss-topbar`, `64px`): ShareSync logo (`favicon.svg`), search (`#search`), theme toggle, real notifications (`#notifications`), profile menu.
  - Row 2 (`.ss-subnav`, `48px`): `Overview`, `Portfolio`, `Transactions`, `Analytics`, `Investment Intel`, `Watchlist`, `Companies`, `Goals`, `Dividends`, `Reports`, plus `More` dropdown (`Simulator`, `Alerts`, `Learning Center`, `Activity Log`, `Settings`, role-gated `Admin Control`).
- **Mobile:** Horizontal scroll strictly inside `.ss-subnav-scroll`; zero whole-page horizontal overflow.

---

## 5. Motion & Accessibility
- Hover/focus: `140ms`, buttons: `120ms`, dropdowns: `170ms`, modals: `190ms`, nav transitions: `160ms`, page entrance: `190ms`, chart entrance: `450ms`.
- Respects `prefers-reduced-motion`; zero bounce or infinite animation.
- Light theme is default for new users while preserving saved `"dark"` / `"system"` preferences.
