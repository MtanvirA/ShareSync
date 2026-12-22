# ShareSync UI/UX Redesign Plan (All 18 Pages)

**Branch:** `feature/sharesync-saas-ui`
**Stage 1 Status:** Complete (Design System, Shell, Dashboard, Login, Registration)

---

## 1. Complete Page Audit (18 HTML Pages)

| # | Page | Title | Lines | Shell | Chart.js | Inline `<style>` | Stylesheets | Extra JS | Stage |
|---|---|---|---:|---|---|---|---|---|---|
| 1 | `index.html` | Portfolio Dashboard | 717 | New `ss-shell` | Yes | No | `sharesync-ui.css`, `pages/dashboard.css` | `shell.js`, `app.js` | **Stage 1 (Done)** |
| 2 | `login.html` | Sign In | 176 | Auth shell | No | No | `sharesync-ui.css`, `pages/auth.css` | `shell.js`, `app.js` | **Stage 1 (Done)** |
| 3 | `register.html` | Register | 203 | Auth shell | No | No | `sharesync-ui.css`, `pages/auth.css` | `shell.js`, `app.js` | **Stage 1 (Done)** |
| 4 | `portfolio.html` | Portfolio | 833 | Legacy | Yes | No | `style.css` | `app.js` | Stage 2 |
| 5 | `transactions.html` | Transactions | 1,085 | Legacy | No | No | `style.css` | `app.js` | Stage 2 |
| 6 | `watchlist.html` | Watchlist | 763 | Legacy | Yes | No | `style.css` | `app.js` | Stage 2 |
| 7 | `company.html` | Company Profile | 699 | Legacy | Yes | No | `style.css` | `app.js` | Stage 2 |
| 8 | `analytics.html` | Portfolio Analytics | 1,051 | Legacy | Yes | Yes | `style.css` | `app.js` | Stage 3 |
| 9 | `investment-intelligence.html` | Investment Intelligence | 723 | Legacy | Yes | Yes | `style.css` | `app.js`, `investment-intelligence.js` | Stage 3 |
| 10 | `reports.html` | Reports | 978 | Legacy | Yes | No | `style.css` | `app.js` | Stage 3 |
| 11 | `goals.html` | Portfolio Goals & Progress | 588 | Legacy | No | Yes | `style.css` | `app.js` | Stage 3 |
| 12 | `simulator.html` | Investment Simulator | 872 | Legacy | Yes | Yes | `style.css` | `app.js` | Stage 3 |
| 13 | `dividends.html` | Dividends | 743 | Legacy | Yes | No | `style.css` | `app.js` | Stage 4 |
| 14 | `alerts.html` | Alerts | 531 | Legacy | No | No | `style.css` | `app.js` | Stage 4 |
| 15 | `activity.html` | Activity Timeline | 501 | Legacy | No | Yes | `style.css` | `app.js` | Stage 4 |
| 16 | `settings.html` | Settings | 889 | Legacy | Yes | No | `style.css` | `app.js` | Stage 4 |
| 17 | `learning-center.html` | Learn & Formulas | 1,281 | Legacy | No | No | `style.css`, `learning-center.css` | `app.js`, `learning-center.js` | Stage 4 |
| 18 | `admin.html` | Admin Panel | 889 | Legacy | No | Yes | `style.css` | `app.js` | Stage 4 |

---

## 2. Key Design Inconsistencies Found in Legacy UI
1. **Monolithic stylesheet:** `frontend/css/style.css` (`6,117` lines, `124.3 KB`) mixes overlapping generations of variables, dark-mode overrides, and page rules.
2. **Inline `<style>` blocks:** 8 legacy pages (`activity`, `admin`, `analytics`, `goals`, `investment-intelligence`, `login`, `register`, `simulator`) duplicated CSS inline.
3. **Conflicting color palette:** Legacy used bright cobalt blue (`#1D4ED8`), purple chart accents (`#7C3AED`), and dark navy sidebar (`#0F172A`) rather than ShareSync's calm forest/slate-teal light-first identity.
4. **Hardcoded fake notifications:** Legacy `index.html` embedded static placeholder notifications (`BEXIMCO`, `GP`, `DSE Market Live Sync`) in HTML rather than showing a truthful empty state before API load.
5. **Decorative chart gradients & rainbow donut:** `app.js` used `createLinearGradient` fills and a rainbow palette (`#2563eb`, `#10b981`, `#f59e0b`, `#8b5cf6`, `#ec4899`).
6. **External/fallback typography:** Referenced `"Inter"` and `"Sora"` without self-hosted font files.
7. **Navigation sprawl:** Legacy sidebar placed secondary links under a Bootstrap `"More"` dropdown inside the sidebar rather than clearly grouped sections with desktop collapse and mobile off-canvas drawer.

---

## 3. Phased Migration Roadmap

### Stage 1 — Foundation & Reference Pages *(Complete)*
- Self-hosted `IBM Plex Sans` & `IBM Plex Mono` `.woff2` fonts.
- Modular CSS architecture (`frontend/css/sharesync-ui.css` + 11 `design-system/*` modules + `pages/dashboard.css`, `pages/auth.css`).
- Reusable shell (`frontend/js/shell.js`) with desktop collapse, mobile drawer, password toggles, and `Escape` handling.
- Reference pages: `index.html`, `login.html`, `register.html`.

### Stage 2 — Core Portfolio Workflows *(Next)*
- Migrate `portfolio.html`, `transactions.html`, `watchlist.html`, `company.html` to `ss-shell` and `sharesync-ui.css`.
- Create page stylesheets `pages/portfolio.css` and `pages/transactions.css` as needed.
- Replace remaining Chart.js gradients on `company.html`, `portfolio.html`, and `watchlist.html`.

### Stage 3 — Analytics & Quantitative Modules
- Migrate `analytics.html`, `investment-intelligence.html`, `reports.html`, `goals.html`, `simulator.html`.
- Move inline `<style>` blocks into dedicated `pages/*.css` files.
- Harmonize `investment-intelligence.js` chart palettes with `--ss-*` tokens.

### Stage 4 — Supporting, Educational & Admin Pages + Cleanup
- Migrate `dividends.html`, `alerts.html`, `activity.html`, `settings.html`, `learning-center.html` (retire/harmonize `learning-center.css`), and `admin.html`.
- Once all 18 pages use `sharesync-ui.css`, retire legacy `frontend/css/style.css`.
- Complete final cross-page dark/light contrast, keyboard, and responsive audit.
