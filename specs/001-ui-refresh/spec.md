# 001: Admin dashboard UI refresh

Status: **Approved 2026-12-29** (D2–D4 as recommended; D1 changed to Roboto)
Branch: `feat_ui_refresh_v2` (from `origin/main`)
Related: [design.md](design.md) (how), [tasks.md](tasks.md) (order of work)

## Goal

Make the admin dashboard look clean and modern, and make its text comfortable to read during a full working day.

## Problems today

| #   | Problem                                 | Evidence                                                                                                                                               |
| --- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| P1  | Text is too small                       | 41 uses of 10px or 11px text and 137 of 12px. Table headers and badges are 12px; small buttons are 12.8px.                                             |
| P2  | Controls are small                      | Default buttons and inputs are 32px high, small buttons 28px. Screens override this by hand (`h-9`).                                                   |
| P3  | Page layout is inconsistent             | On Bookings, Drivers and similar pages the title sits 16–24px left of the cards and table below it. Dashboard has a maximum width; other pages do not. |
| P4  | Metric cards come in two designs        | Dashboard uses one card. Bookings, Customers and Wallet use another, copied across five files.                                                         |
| P5  | Status colours are redefined per screen | The booking `StatusBadge` exists three times. Some versions have no dark-mode colours.                                                                 |
| P6  | Primary buttons do not react to hover   | The hover style applies only to links styled as buttons.                                                                                               |

## Requirements

### R1. Readable type

- R1.1 No text in the app is smaller than 13px.
- R1.2 Body text, table cells, form labels and navigation are 15px on desktop.
- R1.3 Every page title has the same size and weight. The same applies to section titles and to metric values.
- R1.4 The ₦ sign renders in the same typeface as the digits beside it.
- R1.5 Digits in tables and metric cards align vertically.

### R2. Consistent layout

- R2.1 On every page, the title, cards, filters and table share the same left and right edges.
- R2.2 Every page inside the app uses one shared page header: title, optional description, optional actions.
- R2.3 At 375px wide, no page scrolls sideways. Wide tables scroll inside their own container.

### R3. Consistent components

- R3.1 All metric cards use one component.
- R3.2 A given status has the same label style and colour on every screen, in light and dark mode.
- R3.3 Default buttons, inputs and selects are 36px high and line up when placed side by side.
- R3.4 Every button has visible hover and keyboard-focus states.

### R4. Clean visual style

- R4.1 Surfaces are separated by a thin border or by background, not by stacked borders, rings and shadows.
- R4.2 Colour is reserved for the primary action, the active navigation item, and status.
- R4.3 Normal-size text meets WCAG AA contrast (4.5:1) in light and dark mode.

### R5. Nothing else changes

- R5.1 Routes, role permissions, API calls, form validation and table behaviour are unchanged.
- R5.2 `npm run typecheck` and `npm run build` pass. Lint reports no more than today's 14 problems (11 errors, 3 warnings).

## Out of scope

- New features, charts, or changes to navigation structure
- Backend or `actions/` changes
- Fixing existing lint errors
- Email templates and the mobile apps

## Decisions

| #   | Question                         | Recommendation                                                                                                                                                                        |
| --- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Which typeface?                  | **Roboto**, replacing Nunito (chosen 2026-12-29; Inter was used first). Nunito's rounded shapes look casual in dense tables. Geist was considered but has no ₦ glyph; Roboto has one. |
| D2  | How much larger should text be?  | **One step**: 12→13px and 14→15px. Going to 14/16px would push more table columns off screen.                                                                                         |
| D3  | Keep the blue primary colour?    | **No longer.** Kept at first; replaced on 2026-12-29 by charcoal and gold taken from the logo.                                                                                        |
| D4  | Add a visible light/dark switch? | **Yes**, in the user menu. Today the only control is an undocumented `D` key. This is the one small addition to scope.                                                                |

## Found while auditing

The **Pending** card on the Bookings page always shows `0`; the number is hardcoded in `components/app/booking/section-cards.tsx`. Decided 2026-12-29: removed in phase 3 until real data is available.
