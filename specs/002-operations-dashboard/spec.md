# 002: Operations dashboard

Status: **Approved 2026-12-29** (D1 changed: every role sees money figures)
Branch: `feat_operations_dashboard`, stacked on `feat_ui_refresh_v2`
Depends on: `metride-backend/specs/001-delivery`, phases 1–2
Related: [tasks.md](tasks.md)

## Goal

Opening the dashboard answers three questions: what needs action now, how is today going, and is the business growing.

## Problems today

| # | Problem | Evidence |
|---|---|---|
| P1 | The home page is 14 count cards of equal weight, with no way to act on them. | `dashboard-overview.tsx` |
| P2 | It has no money figures and no charts, though `recharts` is installed. | `dashboard/page.tsx` |
| P3 | Staff must open several pages to find waiting work: unassigned bookings, driver approvals, payouts. | Sidebar |
| P4 | Every role sees the same cards; Finance gets nothing about payouts. | `getDashboardOverview.ts` |
| P5 | Live tracking uses a hardcoded city list, mostly cities missing from the backend's city seed data, and leaves out Yola and Damaturu. | `live-tracking-map.tsx` |

## New home page, top to bottom

| Section | Shows | Roles |
|---|---|---|
| **Needs attention** | Bookings without a driver, deliveries without a driver, drivers awaiting approval, payout requests, refunds due. Each links to the page where it is handled. Zero items are hidden. | Only items the role can act on |
| **Today** | Rides, deliveries, drivers online now, money collected. Compared with the same time yesterday. | All |
| **Trends** | Rides and deliveries per day, and money collected per day, over 7, 30 or 90 days | All |
| **Recent activity** | Latest rides and deliveries in one table, with a type filter | Admin, Operations |

## Requirements

- R1 The home page shows the sections above and nothing else.
- R2 Every "Needs attention" count equals the number of rows on the page it opens.
- R3 Days follow Nigerian time (Africa/Lagos), not UTC.
- R4 "Money collected" is confirmed payments, less refunds, for rides and deliveries. It is not profit, and the label says so.
- R5 If one section fails to load, the others still appear and the failed one says so.
- R6 The backend enforces the role rules; the page does not only hide figures.
- R7 Bookings and Drivers can be filtered by status, which R2's links depend on.
- R8 Live tracking takes its cities from the backend.
- R9 The sidebar gains **Deliveries** under Operations and **Delivery rates** under Configuration.
- R10 The page meets the layout, type and contrast rules of [001](../001-ui-refresh/spec.md).

## What moves or goes

| Today's cards | Becomes |
|---|---|
| Booking counts | Today, Trends, and the cards on the Bookings page |
| Driver approved, pending, rejected | Needs attention, and the Drivers page |
| Customer active, new, inactive | Already on the Customers page; removed from home |

## API

- `GET /admins/dashboard/summary`: needs attention and today, limited to the caller's role
- `GET /admins/dashboard/trends?days=7|30|90`: one row per day, including days with zero
- `GET /admins/dashboard/activity?type=ride|delivery`: latest rides and deliveries

The current `/overview` endpoint stays until nothing uses it.

## Out of scope

- Changes to MVest, Promotions, Wallet and existing Settings pages
- Profit reporting, exports, scheduled reports, custom date ranges

## Decision

| # | Question | Decision |
|---|---|---|
| D1 | Should Operations staff see money figures? | **Yes.** Wallet pages stay limited to Admin and Finance. |
