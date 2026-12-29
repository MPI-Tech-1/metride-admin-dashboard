# 001: Design

Implements [spec.md](spec.md).

## Approach

Change the shared layers first (theme tokens, then `components/ui`, then shared app components) so most screens improve without being edited. Then migrate each screen to the shared components.

## 1. Type (R1)

Load Roboto through `next/font/google` in `app/layout.tsx` and point `--font-sans` and `--font-heading` at it. Preload both `latin` and `latin-ext`, because ₦ (U+20A6) is served in `latin-ext`.

Override Tailwind's own size tokens in the `@theme` block of `app/globals.css`:

| Token | Now | New | Line height | Used for |
|---|---|---|---|---|
| `text-xs` | 12px | **13px** | 18px | Table headers, badges, captions |
| `text-sm` | 14px | **15px** | 22px | Body, cells, labels, navigation, buttons |
| `text-base` | 16px | 16px | 24px | Card titles, inputs on mobile |
| `text-lg` | 18px | 18px | 26px | Section titles |
| `text-2xl` | 24px | 24px | 32px | Page titles, metric values |

Sizes are set in `rem` so browser zoom and font-size preferences still work.

Why override the tokens rather than add new names: it corrects the 356 existing uses of `text-xs` and `text-sm` in one place, and `tailwind-merge` already understands these names. A custom name such as `text-caption` could be mistaken for a colour class and dropped.

All `text-[10px]`, `text-[11px]` and `text-[0.8rem]` become `text-xs`.

Weights: 600 for titles and metric values, 500 for labels and names, 400 for the rest. 700 is no longer used inside the app.

## 2. Colour and surfaces (R4)

- `--background` becomes a very light cool gray and `--card` pure white, so cards stand out without shadows.
- `--primary` gets slightly more chroma, same hue.
- New tokens `--success`, `--warning`, `--info`, each with a light and dark value. `--destructive` stays for errors.
- `Card` keeps its 1px border and loses its shadow. Screens drop their extra `ring` and `shadow` classes.

## 3. Primitives in `components/ui` (R3.3, R3.4)

| Component | Change |
|---|---|
| `button` | Default 36px, `sm` 32px, `lg` 40px, icon sizes to match. Add hover to `default`. |
| `input`, `select` | 36px, so they match buttons. |
| `badge` | 24px high. Add `success`, `warning`, `info` and `neutral` variants. |
| `card` | 20px padding, no shadow, title at weight 600. |
| `table` | 44px header row. Cell padding unchanged, to limit extra height. |
| `data-table` | Remove its own side padding; the page supplies it. |
| `sidebar` | 36px items, and a clearer active state using the primary colour. |

## 4. Shared app components (R2, R3)

| New file | Purpose |
|---|---|
| `components/app/common/page-shell.tsx` | Page width (max 1440px) and vertical spacing. Replaces the wrapper repeated on each page. Side padding belongs to `AppLayout`, so nothing below it adds its own. |
| `components/app/common/page-header.tsx` | `title`, `description?`, `actions?` |
| `components/app/common/metric-card.tsx` | `label`, `value`, `icon?`, `hint?`, `trend?`, plus `MetricGrid`. Replaces both existing designs. |
| `components/app/common/status-badge.tsx` | Maps a status to a label and badge variant. |

Status colours:

| Variant | Statuses |
|---|---|
| `success` | completed, approved, paid, trip ended, credit, active |
| `warning` | pending, awaiting action |
| `info` | assigned, heading to pickup, picked up |
| `destructive` | cancelled, rejected, failed, debit |
| `neutral` | created, not started, inactive, unknown values |

`status-badge.tsx` is the only place this mapping lives. Unknown statuses fall back to `neutral` with readable text, so a new backend status never breaks a screen.

Live tracking keeps its full-bleed map and does not use the `PageShell` maximum width.

## Risks

| Risk | Handling |
|---|---|
| Larger text makes wide tables wider | Tables already scroll in their container. Check Bookings, the widest, at 1280px. |
| Fixed heights clip larger text | Search for fixed `h-*` on text containers while migrating each screen. |
| `DataTable` padding change affects every list | Do it in the same task as the `PageShell` migration, never separately. |

## Verification

- Static checks: typecheck, build, lint count, and searches that must return nothing (listed in tasks.md).
- Visual checks: each screen at 375, 1280 and 1536px, in light and dark mode. This needs a running backend and an admin login.
