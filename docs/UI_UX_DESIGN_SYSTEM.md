# ShareSync UI/UX Design System

**Status:** Stage 1 implemented (Dashboard, Login, Registration)
**Design direction:** Light-first, calm financial portfolio workspace
**Scope:** Shared visual language for HTML5, CSS3, Vanilla JavaScript, Bootstrap 5, Bootstrap Icons, and Chart.js.

---

## 1. Brand & Product Principles
1. **Financial clarity before decoration** — solid colors, crisp borders, subtle short-range shadows, zero decorative gradients or glassmorphism.
2. **Consistent behavior across every page** — shared application shell, tokens, typography, and motion language.
3. **Dense data stays scannable** — tabular numerals (`IBM Plex Mono`), aligned columns, restrained information hierarchy.
4. **Real API data only** — no fabricated market state, fake transactions, or placeholder notifications.
5. **Preserve existing contracts** — all DOM IDs, backend APIs, authentication, authorization, and financial formulas remain intact.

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

## 3. Typography (Self-Hosted)
All fonts are self-hosted in `frontend/assets/fonts/` (`.woff2`, zero runtime Google Fonts CDN dependency):
- **UI (`--ss-font-sans`):** `IBM Plex Sans` — weights `400`, `500`, `600`, `700`
- **Financial / Numeric (`--ss-font-mono`):** `IBM Plex Mono` — weights `400`, `500`, `600` (`font-variant-numeric: tabular-nums`)

Scale:
- Eyebrow: `11px` uppercase, `600`, `+0.08em` tracking
- Page title: `24px`, `600`, `-0.015em` tracking
- Section title: `15px`, `600`
- Body: `14px`, `400`, `1.5` line-height
- KPI numeric value: `22px` mono, `600`, tabular numerals
- Table cell numeric: `12.5px` mono, `400/600`, right-aligned

---

## 4. Spacing, Radius & Elevation
- **Spacing rhythm (4px base):** `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48px`
- **Radii:** `--ss-radius-sm: 6px` (buttons, inputs, nav items), `--ss-radius-md: 10px` (dropdowns), `--ss-radius-lg: 12px` (panels, KPI strip, auth card, modals), `--ss-radius-pill: 999px` (status badges)
- **Elevation:** Structural 1px borders first; subtle shadows (`--ss-shadow-xs`, `--ss-shadow-sm`, `--ss-shadow-md`) reserved for panels, auth card, dropdowns, and modals.

---

## 5. Modular CSS Architecture
Entry point: `frontend/css/sharesync-ui.css` (leaves legacy `frontend/css/style.css` untouched for unmigrated pages):
- `design-system/tokens.css` — Light & dark CSS variables + Bootstrap bridge
- `design-system/typography.css` — `@font-face` declarations & type scale
- `design-system/base.css` — Global defaults, focus-visible, skip link, scrollbar, admin visibility
- `design-system/layout.css` — Persistent shell grid, page headers, mobile drawer backdrop
- `design-system/navigation.css` — Sidebar (`240px` / `72px` collapsed), `64px` topbar, search, dropdowns
- `design-system/components.css` — Buttons, panels, badges, modals, timeframe pills, empty states, alerts
- `design-system/forms.css` — Inputs, selects, validation states, password visibility toggle
- `design-system/tables.css` — Semantic financial tables with sticky `<thead>` & container scroll
- `design-system/charts.css` — Chart container, donut allocation & legend
- `design-system/motion.css` — Transition rules respecting `prefers-reduced-motion`
- `design-system/utilities.css` — Semantic text & divider helpers
- `pages/dashboard.css` — Stage 1 Dashboard KPI strip, analytics & data grids
- `pages/auth.css` — Stage 1 centered auth layout for `login.html` & `register.html`

---

## 6. Application Shell
- **Sidebar (`240px` expanded / `72px` collapsed):** Neutral `--ss-surface`, 1px right border, ShareSync brand mark, grouped navigation (`Workspace`, `Analysis`, `Insights`, `Account`, `Administration` gated by `html.is-admin-user`). Active route uses `--ss-forest-tint` + `--ss-forest` (no left-edge colored bar).
- **Mobile (`< 992px`):** Off-canvas drawer with backdrop, focus return, and `Escape` close.
- **Topbar (`64px`):** Mobile menu trigger, breadcrumb, global search (`#globalSearchInput`), theme toggle (`#themeToggleBtn`), notifications dropdown (truthful empty state until API returns real items), profile dropdown.

---

## 7. Charts & Financial Data
- Removed decorative canvas linear gradients from `portfolioChart` in `app.js`.
- Uses solid profit/loss strokes (`#168052` / `#B64B46` light; `#38B980` / `#E1706A` dark) with restrained translucent alpha fill (`0.08`).
- Replaced rainbow sector palette with calm ShareSync palette (`#1E4D3B`, `#2B5B6C`, `#4A7C6F`, `#946D2E`, `#5B7A8C`, `#6B8E6E`, `#7B6B52`, `#5D6A63`, `#849087`).
- Chart animation duration: `450ms` (disabled when `prefers-reduced-motion: reduce`).

---

## 8. Motion & Accessibility
| Interaction | Duration |
|---|---:|
| Button feedback | `120ms` |
| Hover / focus | `140ms` |
| Dropdown reveal | `170ms` |
| Modal opening | `190ms` |
| Sidebar expand/collapse | `220ms` |
| Page entrance | `190ms` |
| Chart entrance | `450ms` |

- Easing: `cubic-bezier(0.2, 0.0, 0.15, 1)`
- Respects `prefers-reduced-motion` (`motion.css` + Chart.js animation toggle).
- Keyboard accessible skip link, `:focus-visible` outlines, `role="region" tabindex="0"` table wrappers, `aria-expanded` / `aria-pressed` / `aria-label` on controls, semantic `<th scope="col">`.
- Color is never the sole indicator of profit/loss (`+`/`-` signs and arrow icons accompany values).

---

## 9. Stage 1 Reference Pages
1. `frontend/index.html` — Dashboard
2. `frontend/login.html` — Sign In (with password visibility toggle; no demo credentials displayed)
3. `frontend/register.html` — Registration (with password visibility toggles)
