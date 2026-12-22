# ShareSync UI/UX Redesign Plan

**Branch:** `feature/sharesync-saas-ui`  
**Baseline:** `bc37518a9dcbc5fb7261d0af04f668eedb72be8c`  
**Current status:** Planning and design-system foundation  
**Frontend delivery model:** ASP.NET Core serves the `frontend/` directory as static files via `UseStaticFiles`.

## 1. Product direction

ShareSync is a DSE-focused portfolio tracking and analysis workspace. The redesign must emphasize trust, clarity, useful information density, and coherent workflows. It must not look like a generic admin template or AI-generated dashboard.

Core principles:
- Financial clarity beats decoration.
- Warm, light-first surfaces with a well-designed dark theme.
- Forest green and slate teal are brand accents, distinct from profit/loss semantic colors.
- No decorative gradients, glassmorphism, excessive blur, glowing borders, animated blobs, or colored left-edge accent bars.
- IBM Plex Sans for interface text and IBM Plex Mono for financial values, with fonts self-hosted.
- Motion is short, purposeful, accessible, and respects reduced-motion preferences.
- Real backend data only. No fabricated transactions, market states, or notifications.
- Existing APIs, authentication, roles, calculations, and database behavior must remain intact.

## 2. Existing frontend inventory

The current frontend has 18 HTML pages. Authenticated pages share a repeated topbar/sidebar structure and load `js/app.js`; login and registration use the same global stylesheet but contain inline authentication styles.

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
- `css/style.css` (approximately 6,100 lines, multiple styling generations and override sections)
- `css/learning-center.css`
- `js/app.js` (shared client orchestration, API access, theme behavior, charts and page-specific handlers)
- `js/learning-center.js`
- `js/investment-intelligence.js`

## 3. Existing technical constraints

The ASP.NET Core app resolves `frontend/` as a physical file provider and serves it through `UseDefaultFiles` and `UseStaticFiles`. These are static HTML documents rather than Razor views with a server-side shared layout.

Therefore:
- Do not assume Razor partials or MVC layout inheritance are available.
- Preserve relative asset URLs and the existing static-file serving model.
- Any shared-shell strategy must be validated against script initialization order, existing DOM IDs, page-specific handlers, role filtering, Bootstrap dropdowns, and mobile navigation.
- Avoid asynchronous shell injection races with `app.js`.
- A reusable shell may be created through a carefully tested include/component mechanism, but keep a safe fallback and prove initialization order before migrating all pages.
- If a shared runtime include would introduce fragility, preserve duplicated semantic shell markup temporarily and standardize it through controlled templates and common CSS/JS. Do not force abstraction at the cost of reliability.

## 4. Initial design system

See `docs/UI_UX_DESIGN_SYSTEM.md` for detailed tokens and component principles.

Initial palette:
- Canvas: `#F7F6F2`
- Surface: `#FFFFFF`
- Muted surface: `#F0F1EC`
- Primary text: `#202923`
- Secondary text: `#5D6A63`
- Muted text: `#849087`
- Border: `#E2E6DF`
- Brand forest: `#1E4D3B`
- Forest hover: `#173E30`
- Brand tint: `#E8F0EB`
- Slate teal: `#2B5B6C`
- Profit: `#168052`
- Loss: `#B64B46`

Values are initial design tokens and must undergo contrast review before production adoption.

## 5. Component inventory

Establish and reuse:
- Application sidebar / mobile drawer
- Topbar / breadcrumb / page title
- Global company search and results
- Notification and profile dropdowns
- Theme control
- Page action groups
- KPI / metric presentation
- Panels and section headers
- Financial data table
- Searchable and filterable table toolbars
- Chart containers, timeframe controls, legends and tooltips
- Forms, validation and helper text
- Tabs and segmented controls
- Status badges and semantic alerts
- Modals, drawers and toast notifications
- Loading, empty and error states
- Responsive data presentation
- Accessible icon buttons and tooltips

Avoid card-overload. Not every module needs a border or its own floating surface.

## 6. Migration plan

### Stage 1: Foundation and three reference pages
- Complete audit of all 18 pages and shared behavior.
- Establish design tokens, fonts, component styles and motion rules.
- Decide and validate shared shell implementation.
- Redesign Dashboard, Login and Registration.
- Verify existing data bindings and form/authentication behavior.
- Capture desktop, tablet and mobile screenshots.
- Review and approve before expanding.

### Stage 2: Shared authenticated shell rollout
- Migrate the remaining authenticated pages to the approved navigation/header.
- Maintain current routes and page-specific menu/role behavior.
- Verify every navigation destination.
- Confirm Bootstrap dropdowns, notifications, profile, search, theme and mobile drawer.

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
- Keyboard and focus navigation
- Reduced motion
- WCAG contrast
- Chart and table overflow
- Loading / empty / error states
- Console and network errors
- Authenticated and signed-out routes
- Browser screenshots and regression checks

## 7. Acceptance viewports

Test at minimum:
- 1440 × 900
- 1366 × 768
- 1024 × 768
- 768 × 1024
- 390 × 844

The mobile experience must be intentionally composed, not a compressed desktop layout.

## 8. Functional preservation checklist

For every migrated page:
- Preserve API URLs, verbs, DTO shapes and authentication header handling.
- Preserve existing DOM IDs when JavaScript depends on them, or update selectors and test them.
- Preserve user role checks and admin visibility.
- Preserve chart data, financial formulas, formatting and time range behavior.
- Preserve filters, tabs, sorting, exports, dialogs and form validation.
- Preserve loading, no-data, API failure and session-expired paths.
- Never present placeholder/demo market information as real live data.
- Do not change backend, database or financial logic during a visual-only task.

## 9. Delivery and Git workflow

- Keep this work on `feature/sharesync-saas-ui`.
- Base it on the latest verified `mysql-version` commit.
- Keep `mysql-version` and `main` untouched during implementation.
- Make focused commits by milestone.
- Do not stage datasets, local configuration, secrets or private academic documents.
- Run targeted frontend and backend verification after each meaningful milestone.
- Do not merge until the visual review and regression checklist are complete.

## 10. Open risks to resolve during Stage 1

1. The static-file delivery model has no server-side HTML layout inheritance; a shared shell mechanism must not race with page scripts.
2. `style.css` is large and contains accumulated override generations. Refactor carefully and do not replace it wholesale without selector and page coverage.
3. Authenticated pages use repeated shell markup but may have page-specific controls, role conditions and DOM IDs.
4. The existing topbar notification area includes hard-coded sample notifications in `index.html`. Replace these only after verifying the real notification API; otherwise render a truthful empty state.
5. A number of styles and controls use inline CSS. Migrate them only when safe and verify dynamic styles are not being generated by JavaScript.
6. Charts use JavaScript-generated gradients. Replace decorative fills with restrained solid series colors, preserving datasets and semantics.
7. Dark mode currently uses a blue/slate palette; a coherent forest/teal dark palette must be designed rather than mechanically inverting light tokens.

## 11. Stage 1 completion criteria

Stage 1 is complete only when:
- The design system document is accurate and implemented.
- Dashboard, Login and Registration share one coherent identity.
- Desktop and mobile browser screenshots are reviewed.
- Existing dashboard API data and charts still render correctly.
- Login and registration validation and authentication behavior still work.
- Theme behavior remains correct.
- No console errors or broken asset paths are introduced.
- Reduced-motion and keyboard/focus behavior are verified.
- The work is committed to the feature branch with a clear report.

No other page-family migration should begin before the Stage 1 review is accepted.
