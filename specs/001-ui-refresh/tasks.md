# 001: Tasks

Implements [design.md](design.md). Each phase leaves the app working and is one commit.

## Phase 1: Foundation
- [x] 1.1 Swap Nunito for Roboto, with `latin` and `latin-ext` (R1.4)
- [x] 1.2 Override type tokens in `app/globals.css` (R1.1, R1.2)
- [x] 1.3 Update surface and primary colours; add success, warning and info tokens (R4)
- [x] 1.4 Update `button`, `input`, `select`, `badge`, `card`, `table` (R3.3, R3.4)

## Phase 2: Shell and shared components
- [x] 2.1 Restyle sidebar, navigation, user menu and top bar (R4.2)
- [x] 2.2 Add the light/dark switch to the user menu (D4)
- [x] 2.3 Add `PageShell`, `PageHeader`, `MetricCard`, `StatusBadge` (R2, R3)

## Phase 3: Dashboard and list pages
- [x] 3.1 Dashboard
- [x] 3.2 Remove `DataTable` side padding and migrate every page that uses it, together: bookings, customers, drivers, online rewards, driver wallets, payouts, admin users, and the customer and driver detail tabs (R2.1)
- [x] 3.3 Replace the five copied metric-card files' markup with `MetricCard` (R3.1)

## Phase 4: Remaining screens
- [x] 4.1 Booking, driver and customer detail pages
- [x] 4.2 Active drivers and live tracking
- [x] 4.3 Promotions and MVest
- [x] 4.4 Settings: cities, popular routes, ride types, vehicle makes and models, driver reward
- [x] 4.5 Login and payment success
- [x] 4.6 Dialogs and forms

## Phase 5: Verify
- [x] 5.1 No small text left: `grep -rnE 'text-\[(8|9|10|11|12)px\]|text-\[0\.' app components` returns nothing (R1.1)
- [x] 5.2 No local status colour maps left outside `status-badge.tsx` (R3.2)
- [x] 5.3 Contrast of text and badge colours checked in both modes (R4.3)
- [x] 5.4 Typecheck and build pass; lint is at or below 14 problems (R5.2)
- [x] 5.5 Visual check at 375, 1280 and 1536px, light and dark (R2.3)
- [x] 5.6 `git diff origin/main -- actions lib/permissions.ts middleware.ts` shows only the table paging fix (`listDriverTransactions.ts`, `countDriverTransactions.ts`) (R5.1)
