# SupportHub — Design System Rules (CLAUDE.md)

Rules for implementing SupportHub's Figma designs as code. Apply to every Figma-driven change.
> Assumes React + TypeScript with CSS variables (or Tailwind theme). Adjust paths to match the repo once it exists.

## Design Tokens (source of truth)

Tokens come from the Figma `SupportHub Tokens` collection. Mirror them as CSS variables in `src/styles/tokens.css` and **never hardcode** colours, spacing, radius, or font size.

```css
:root {
  /* color — bind to semantics, not primitives */
  --color-bg: #F9FAFB;        --color-surface: #FFFFFF;
  --color-text-primary: #2E2152;  --color-text-secondary: #6B7280;
  --color-text-on-primary: #FFFFFF;  --color-border: #E5E7EB;
  --color-primary: #6D28D9;   --color-primary-hover: #5B21B6;
  --color-accent: #10B981;    --color-success: #047857;
  --color-warning: #B45309;   --color-danger: #DC2626;
  /* spacing (8pt) */
  --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px;
  --space-6:24px; --space-8:32px; --space-12:48px; --space-16:64px;
  /* radius */ --radius-sm:8px; --radius-md:12px; --radius-lg:16px; --radius-pill:999px;
  /* type */ --font-xs:12px; --font-sm:14px; --font-md:16px; --font-lg:20px; --font-xl:24px; --font-2xl:32px;
}
```

- IMPORTANT: Never hardcode hex/px values — use `var(--color-*)`, `var(--space-*)`, `var(--radius-*)`, `var(--font-*)`.
- IMPORTANT: Bind to **semantic** tokens (`--color-primary`), never primitives.
- Body text floor is `--font-md` (16px); max 4 sizes per view.

## Components

- UI components live in `src/components/ui/`. Reuse before creating.
- `Button` — props `variant: 'primary' | 'secondary' | 'ghost' | 'destructive'`, `state`. Primary = `--color-primary` fill + `--color-text-on-primary`. Never use hover to reveal interactivity (touch-first product).
- `Input` — always a visible `<label>`; supports `masked` (date `DD/MM/YYYY`, phone) and `dropdown`; states default/focus/error; min-height 48px.
- `StatCard` — `tone: 'neutral' | 'success' | 'warning'`; big value + label + comparison line.
- `ListRow` — avatar + primary text (`--color-text-primary`, semibold) + secondary (`--color-text-secondary`) + right metadata + divider.
- `ProgressBar` — `status: 'on-track' | 'at-capacity'` (colour + label, never colour alone).
- `NavTile`, `ConfirmationPanel`.

## Accessibility (non-negotiable)

- IMPORTANT: Text contrast ≥ 4.5:1; UI/icons ≥ 3:1. The semantic tokens are pre-checked — stay on them.
- Touch targets ≥ 44×44px.
- Status is always colour **plus** text/icon, never colour alone.
- Every interactive element defines default / pressed / focus / disabled / loading.

## Figma MCP Flow (do not skip)

1. `get_design_context` for the exact node(s); if too large, `get_metadata` then re-fetch.
2. `get_screenshot` for visual reference.
3. Map Figma values to the CSS variables above (look up the bound token name, not the raw value).
4. Reuse existing components in `src/components/ui/` before creating.
5. Validate 1:1 against the Figma screenshot for look and behaviour.

## Assets

- Use the localhost sources the Figma MCP returns directly; do not invent placeholders.
- Do NOT install new icon libraries — icons come from the Figma payload.
- Store downloaded assets in `public/assets/`.

## Project conventions

- Components: PascalCase, one folder each (`Button/index.tsx`).
- Mobile-first; breakpoints 640 / 768 / 1024 / 1280.
- Keep this file in version control; update when tokens or components change.
