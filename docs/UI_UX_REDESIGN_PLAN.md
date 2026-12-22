# ShareSync UI/UX Redesign Plan

**Branch:** `feature/sharesync-saas-ui`
**Baseline:** `bc37518a9dcbc5fb7261d0af04f668eedb72be8c`
**Stage 1 status:** Complete for `index.html`, `login.html`, `register.html` (**Seashell Garnet Afternoon** palette, two-tier horizontal top navigation, self-hosted Google Sans variable font + `OFL.txt`, shared `favicon.svg` linked across all 18 HTML pages, `sharesync-icons.svg` navigation sprite, real Notifications API integration, light-first default, zero decorative gradients)
**Stage 2 status:** Complete for `portfolio.html`, `transactions.html`, `watchlist.html`, `company.html` (migrated off legacy `css/style.css` to `css/sharesync-ui.css` + dedicated page stylesheets; preserved all DOM IDs, CSV import wizard, forms, modals, filters, sorting, pagination, and Chart.js solid-stroke palette)
**Frontend delivery model:** ASP.NET Core serves the `frontend/` directory as static files via `UseStaticFiles`.

## 1. Confirmed product-owner decisions

These decisions supersede all earlier conflicting design suggestions:

- Use Google Sans as the primary self-hosted typeface, sourced from the official Google Sans project and bundled with its OFL 1.1 license.
- Preserve the horizontal top navigation. Do not add a persistent vertical sidebar, collapsed icon rail or off-canvas sidebar.
- Adopt the supplied **Seashell Garnet Afternoon** palette.
- No emoji anywhere in the application interface or visual assets.
- No photographs, stock photography, people photography or photorealistic illustrations.
- Use a coherent custom SVG favicon and meaningful, consistent SVG icons for every navigation destination.
- Vector illustrations are optional and only appropriate when they improve comprehension. Do not add decorative illustrations to data-dense screens.
- Avoid gradients and generic AI-generated SaaS styling.

## 2. Palette interpretation

The supplied palette image displays six swatches. The upper-middle coral/pink swatch is visually approximately `#F96E81`, but its printed label says `#30525C`. The label does not match the swatch. Treat the visible coral as the accent and retain `#30525C` as the Deep Harbor structural/text color.

Primary palette:
- Deep Harbor: `#30525C`
- Lagoon: `#09A1A1`
- Seashell: `#F6C992`
- Garnet Coral: `#F96E81` (visual sample from the swatch)
- Mist Blue: `#ACC0D3`
- Dusty Rose: `#D396A6`
- Steel Blue: `#5484A4`

Use Lagoon as the primary accent and a darker accessible derivative such as `#087F80` for small-text/button contexts. Deep Harbor carries the main text hierarchy. Use the lighter colors mostly for surfaces and supporting data categories, not low-contrast text on white. See `docs/UI_UX_DESIGN_SYSTEM.md` for the detailed role map, dark theme and contrast rules.

## 3. Product direction

ShareSync is a DSE-focused portfolio tracking and analysis workspace. Emphasize trust, clarity, useful information density, and coherent workflows. It must not look like a generic admin template or AI-generated dashboard.

Core principles:
- Financial clarity beats decoration.
- Warm neutral surfaces with the Seashell Garnet Afternoon brand colors.
- Brand colors and financial semantic colors are distinct.
- No gradients, glassmorphism, excessive blur, glowing borders, emoji, photo imagery, or colored left-edge accent bars.
- Google Sans is the primary self-hosted typeface.
- Motion is short, purposeful, accessible and respects reduced-motion preferences.
- Real backend data only. No fabricated transactions, market states, alerts or notifications.
- Existing APIs, authentication, roles, calculations and database behavior must remain intact.

## 4. Existing frontend inventory

The current frontend has 18 HTML pages. Authenticated pages share a repeated topbar/horizontal navigation structure and load `js/app.js`; login and registration use the same global stylesheet but contain inline authentication styles.

| Page | File | Primary workflow | Redesign group |
|---|---|---|---|
| Overview | `index.html` | Portfolio snapshot, performance, allocation, holdings, recent activity | Reference |
| Portfolio | `portfolio.html` | Portfolio positions and valuation | Core investing |
| Transactions | `transactions.html` | Buy/sell ledger and transaction entry | Core investing |
| Analytics | `analytics.html` | Portfolio and market analysis | Analytics |
| Watchlist | `watchlist.html` | Security tracking and price targets | Market research |
| Company Profile | `company.html` | Security profile and price history | Market research |
| Dividends | `dividends.html` | Dividend income and history | Core investing |
| Goals | `goals.html` | Portfolio goals and progress | Analytics |
| Reports | `reports.html` | Portfolio reporting and exports | Analytics |
| Investment Intelligence | `investment-intelligence.html` | Investment insights and scoring | Analytics |
| Simulator | `simulator.html` | Scenario / investment simulation | Analytics |
| Learning Center | `learning-center.html` | Learning material and formulas | Supporting |
| Activity | `activity.html` | Account activity history | Supporting |
| Alerts | `alerts.html` | Price / portfolio alerts | Supporting |
| Settings | `settings.html` | Profile and account preferences | Account |
| Admin | `admin.html` | Administrative controls | Admin |
| Login | `login.html` | Authentication | Reference |
| Registration | `register.html` | Account creation | Reference |

Shared assets currently include:
- `css/style.css` (approximately 6,100 lines, multiple styling generations)
- `css/learning-center.css`
- `js/app.js` (shared client orchestration, API access, theme behavior, charts and page-specific handlers)
- `js/learning-center.js`
- `js/investment-intelligence.js`

## 5. Existing technical constraints

The ASP.NET Core app resolves `frontend/` as a physical file provider and serves it through `UseDefaultFiles` and `UseStaticFiles`. These are static HTML documents rather than Razor views with server-side layout inheritance.

Therefore:
- Do not assume Razor partials or MVC layout inheritance are available.
- Preserve relative asset URLs and the existing static-file serving model.
- Shared shell strategy must be validated against script initialization order, existing DOM IDs, page-specific handlers, role filtering, Bootstrap dropdowns and navigation behavior.
- Avoid asynchronous shell injection races with `app.js`.
- If shared shell injection introduces fragility, retain semantic shell markup per page while using shared styling and a tested shared navigation behavior.
- Do not force abstraction at the cost of reliability.

## 6. Navigation and shell

Horizontal navigation is a confirmed requirement. No persistent vertical sidebar.

Preferred desktop structure:
1. Compact utility/header row with ShareSync brand, global company search, notifications, theme control and account menu.
2. Horizontal primary navigation directly beneath or integrated with the utility row.
3. Page content below.

Navigation groups:
- Workspace: Overview, Portfolios, Transactions, Watchlist, Companies.
- Analysis: Analytics, Investment Intelligence, Goals, Simulator, Reports.
- Insights: Dividends, Alerts, Learning Center.
- Account: Activity, Settings.
- Administration: Admin routes, displayed only according to existing role rules.

Use a More menu for lower-frequency destinations. At tablet/mobile widths, preserve the horizontal pattern using deliberate horizontal scrolling, compact labels and/or More overflow. Do not convert to a vertical off-canvas sidebar.

## 7. Favicon and vector icon inventory

Starter assets have been created on the feature branch:
- `frontend/favicon.svg` — one branded SVG favicon.
- `frontend/assets/icons/sharesync-icons.svg` — a reusable semantic SVG symbol sprite for navigation and shared controls.

Stage 1 must wire the favicon into all 18 page heads and use the SVG symbols in the redesigned horizontal navigation. Verify the sprite's external `<use>` behavior in supported browsers.

A single branded `frontend/favicon.svg` should be referenced consistently by all 18 pages. Do not generate a different browser favicon for every page; the favicon identifies the ShareSync product.

Every navigation destination should have its own semantically accurate SVG glyph within one consistent icon system:
- Overview: grid / dashboard.
- Portfolio: briefcase / organized holdings.
- Transactions: opposing arrows / ledger movement.
- Analytics: line chart.
- Watchlist: bookmark.
- Companies: building.
- Investment Intelligence: compass / analytical target.
- Goals: target.
- Simulator: sliders / calculator.
- Reports: document-chart.
- Dividends: coin/receipt.
- Alerts: bell.
- Learning Center: open book.
- Activity: clock/history.
- Settings: sliders/cog.
- Admin: shield/check.
- Login: sign-in arrow.
- Registration: user-plus.

Icons should share a 24×24 viewBox, consistent 1.75–1.9 stroke, rounded caps/joins and a restrained outline style. Prefer an SVG sprite or inline SVG and verify same-origin rendering in supported browsers. Use labels with icons; decorative icons should be hidden from assistive technology. No emoji or photos.

## 8. Component inventory

Establish and reuse:
- Brand/header and horizontal navigation.
- Global company search and results.
- Notification and profile dropdowns.
- Theme control.
- Page headers and action groups.
- KPI / metric presentation.
- Panels and section headers.
- Financial data tables.
- Searchable and filterable table toolbars.
- Chart containers, timeframe controls, legends and tooltips.
- Forms, validation and helper text.
- Tabs and segmented controls.
- Status badges and semantic alerts.
- Modals, contextual drawers and toast notifications.
- Loading, empty and error states.
- SVG favicon and navigation icon system.

Avoid card-overload. Not every module needs a border or separate surface.

## 9. Migration plan

### Stage 1: Foundation and three reference pages
- Complete audit of all 18 pages and shared behavior.
- Integrate and verify the existing favicon and SVG sprite assets.
- Implement palette tokens, official Google Sans assets, typography, component styles, motion and SVG icon conventions.
- Create the ShareSync favicon and page/navigation SVG icon set.
- Preserve and redesign horizontal top navigation.
- Redesign Dashboard, Login and Registration.
- Verify existing data bindings and form/authentication behavior.
- Capture desktop, tablet and mobile screenshots.
- Review and approve before expanding.

### Stage 2: Shared horizontal shell rollout
- Migrate remaining authenticated pages to the approved horizontal topbar/navigation.
- Maintain current routes and page-specific menu/role behavior.
- Verify all navigation destinations.
- Confirm Bootstrap dropdowns, notifications, profile, search, theme and responsive nav.

### Stage 3: Core investing workflows
- Portfolio
- Transactions
- Dividends

Prioritize accuracy, numeric alignment, transaction entry usability, filters, validation and empty states.

### Stage 4: Market research workflows
- Watchlist
- Company Profile

Prioritize search, security identification, price history, timestamps, target prices, market-data freshness and clear unavailable states.

### Stage 5: Analytics workspace
- Analytics
- Investment Intelligence
- Goals
- Simulator
- Reports

Preserve all formulas, calculations, Chart.js data series, timeframes and exports. Redesign data hierarchies and chart controls without fabricating insights.

### Stage 6: Supporting and account workflows
- Learning Center
- Activity
- Alerts
- Settings
- Admin

Preserve role gating and admin-only visibility.

### Stage 7: Final visual and interaction QA
- Cross-page consistency
- Desktop/tablet/mobile
- Dark and light theme
- Horizontal navigation behavior
- Favicon and SVG rendering
- Keyboard and focus navigation
- Reduced motion
- WCAG contrast
- Chart and table overflow
- Loading / empty / error states
- Console and network errors
- Authenticated and signed-out routes
- Browser screenshots and regression checks

## 10. Acceptance viewports

Test at minimum:
- 1440 × 900
- 1366 × 768
- 1024 × 768
- 768 × 1024
- 390 × 844

The mobile experience must be intentionally composed, not a compressed desktop layout. Only the nav strip may horizontally scroll; the entire page must not overflow.

## 11. Functional preservation checklist

For every migrated page:
- Preserve API URLs, verbs, DTO shapes and authentication header handling.
- Preserve existing DOM IDs when JavaScript depends on them, or update selectors and test them.
- Preserve user role checks and admin visibility.
- Preserve chart data, financial formulas, formatting and time range behavior.
- Preserve filters, tabs, sorting, exports, dialogs and form validation.
- Preserve loading, no-data, API failure and session-expired paths.
- Never present placeholder/demo market information as real live data.
- Do not change backend, database or financial logic during a visual-only task.

## 12. Delivery and Git workflow

- Keep this work on `feature/sharesync-saas-ui`.
- Base it on the latest verified `mysql-version` commit.
- Keep `mysql-version` and `main` untouched during implementation.
- Make focused commits by milestone.
- Do not stage datasets, local configuration, secrets or private academic documents.
- Run targeted frontend and backend verification after each meaningful milestone.
- Do not merge until the visual review and regression checklist are complete.

## 13. Stage 1 completion criteria

Stage 1 is complete only when:
- The design system is accurate and implemented.
- Dashboard, Login and Registration share one coherent identity.
- Horizontal top navigation is retained; no vertical sidebar is introduced.
- Google Sans is self-hosted from an official source with its OFL.
- The single ShareSync favicon is accurate, legible and used on all pages.
- Navigation destinations each have a consistent semantic SVG icon.
- No emoji or photographic imagery is used.
- Desktop and mobile browser screenshots are reviewed.
- Dashboard API data and charts still render correctly.
- Login/registration validation and authentication behavior still work.
- Theme behavior remains correct.
- No console errors or broken asset paths are introduced.
- Reduced-motion and keyboard/focus behavior are verified.
- Documentation accurately reflects the result.
- Work is committed to the feature branch.

No other page-family migration should begin before Stage 1 review is accepted.
