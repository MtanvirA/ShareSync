# ShareSync UI/UX Design System

**Status:** Stage 1 foundation  
**Design direction:** Light-first, calm financial workspace  
**Scope:** Shared visual language for the existing HTML, CSS, Vanilla JavaScript, Bootstrap 5, and Chart.js frontend.

## Product principles

1. Financial clarity before decoration.
2. Consistent behavior and visual language across every page.
3. Dense data should remain readable, scannable, and accessible.
4. Real API data only. Never fabricate market state, transactions, or notifications.
5. Preserve existing authentication, authorization, API contracts, calculations, and workflows.
6. Prefer reusable primitives and tokens over page-specific overrides.

## Brand and color tokens

The initial palette is provisional until browser contrast checks are complete.

| Token | Light value | Purpose |
|---|---|---|
| `--ss-canvas` | `#F7F6F2` | Main app canvas |
| `--ss-surface` | `#FFFFFF` | Panels and inputs |
| `--ss-surface-muted` | `#F0F1EC` | Secondary surfaces |
| `--ss-ink` | `#202923` | Primary text |
| `--ss-text-secondary` | `#5D6A63` | Supporting text |
| `--ss-text-muted` | `#849087` | Metadata |
| `--ss-border` | `#E2E6DF` | Structural borders |
| `--ss-forest` | `#1E4D3B` | Brand action |
| `--ss-forest-hover` | `#173E30` | Brand hover |
| `--ss-forest-tint` | `#E8F0EB` | Selected brand surface |
| `--ss-teal` | `#2B5B6C` | Secondary accent |
| `--ss-teal-tint` | `#EAF0F2` | Secondary accent surface |
| `--ss-profit` | `#168052` | Positive financial state |
| `--ss-loss` | `#B64B46` | Negative financial state |
| `--ss-warning` | `#946D2E` | Warning state |

Brand color and financial semantic colors are separate concepts. Profit/loss must never be communicated by color alone.

## Typography

- Interface: IBM Plex Sans.
- Financial values, tickers, timestamps and tabular quantities: IBM Plex Mono.
- Self-host font files under the frontend static assets. No runtime dependency on Google Fonts.
- Use tabular numerals for financial values.
- Keep headings compact and functional. Avoid display-font theatrics.
- Font weights and sizes should be loaded/used only where needed.

## Layout and spacing

- Desktop application shell: persistent sidebar, compact topbar, responsive content canvas.
- Sidebar target width: 240px; collapsed rail: approximately 72px.
- Topbar target height: 64px.
- Use a 4px base spacing rhythm: 4, 8, 12, 16, 20, 24, 32, 40, 48.
- Content width and gutters adapt to viewport; avoid unnecessarily wide reading columns.
- Mobile navigation becomes an accessible off-canvas drawer.
- Main content never introduces horizontal page overflow.

## Shape, borders and elevation

- Compact controls: 6–8px radius.
- Standard panels: 10–12px radius.
- Large modal surfaces: 12–14px radius.
- Pills reserved for statuses and compact filters.
- Structural borders take priority over shadows.
- Shadows are subtle, short-range and used to establish layering, not as decoration.

## Navigation and shell

Navigation groups:
- Workspace: Overview, Portfolios, Transactions, Watchlist, Companies.
- Analysis: Analytics, Investment Intelligence, Goals, Simulator, Reports.
- Insights: Dividends, Alerts, Learning Center.
- Account: Activity, Settings.
- Administration: Admin routes, displayed only according to existing role rules.

Active routes use a restrained surface tint and typography, not a colored left-edge stripe. The topbar retains existing search, notification, theme and account behavior. Notification content must be backed by actual API data; otherwise show a truthful empty state.

## Components

Build reusable styles for:
- Sidebar, topbar and page headers.
- Primary, secondary, quiet and icon buttons.
- Text fields, selects, validation and disabled states.
- Panels, KPI summaries and data sections.
- Tables with aligned financial columns and responsive fallbacks.
- Tabs, segmented controls and filters.
- Status badges and semantic alerts.
- Dropdowns, modals, toasts and drawers.
- Loading, empty and error states.
- Chart wrappers, legends and tooltips.

Do not force every content region into a separate card.

## Charts and financial data

- Remove decorative gradients from charts.
- Use consistent solid series colors and restrained alpha fills only when helpful.
- Preserve existing data, labels, formulas, tooltips, ranges and API bindings.
- Ensure dark/light contrast and responsive sizing.
- Values use consistent currency, sign, precision and tabular alignment.
- Never animate financial values in a way that could imply live market changes.

## Motion

Motion communicates state and feedback only.

| Interaction | Target |
|---|---:|
| Hover/focus | 120–160ms |
| Button press | 100–140ms |
| Dropdown | 150–190ms |
| Modal | 170–220ms |
| Sidebar width | 200–260ms |
| Page entrance | 160–220ms |

Prefer opacity and transform. Respect `prefers-reduced-motion`. No bounce, decorative loops, large translations or endless shimmer.

## Accessibility

- Semantic HTML and accessible names.
- Keyboard navigation and visible focus rings.
- WCAG AA contrast for normal text and controls.
- Proper labels and error association.
- Touch targets sized for mobile.
- Reduced-motion support.
- Charts need text summaries or equivalent accessible data context.
- Never rely on color alone for financial status.

## Implementation guardrails

- Preserve the current frontend stack.
- Preserve existing DOM IDs and JavaScript integration points unless migrated with a tested equivalent.
- Do not alter backend APIs, DTOs, business logic, financial calculations or authorization.
- No decorative gradients, glassmorphism, heavy blur, neon, generic AI dashboard patterns, or left-edge accent bars.
- Do not add dependencies unless the benefit is documented and the version is pinned.
- Verify the real application in browser at desktop, tablet and mobile viewports.
