# SupportHub

A real-time dashboard for managing remote customer service teams — helping business owners monitor teams, enhance communication, and leverage data for better service efficiency.

## Design System

The design system lives in both **Figma** and **code**, kept in sync via the rules in `CLAUDE.md`.

### Tokens

All design values are defined as CSS custom properties in `src/styles/tokens.css` and as Figma variables in the `SupportHub Tokens` collection. **Never hardcode** colours, spacing, radius, or font sizes — bind to tokens.

### Components

| Component | Variants / States | Location |
|-----------|-------------------|----------|
| Button | primary / secondary / ghost / destructive | `src/components/ui/Button/` |
| Input | default / focus / error | `src/components/ui/Input/` |
| ListRow | — | `src/components/ui/ListRow/` |
| StatCard | neutral / success / warning | `src/components/ui/StatCard/` |
| ProgressBar | on-track / at-capacity | `src/components/ui/ProgressBar/` |
| NavTile | default / active | `src/components/ui/NavTile/` |
| ConfirmationPanel | — | `src/components/ui/ConfirmationPanel/` |

### Accessibility

- Text contrast ≥ 4.5:1, UI/icons ≥ 3:1 (baked into semantic tokens)
- Touch targets ≥ 44×44px
- Status communicated via colour **and** text/icon, never colour alone

## Documentation

| Document | Description |
|----------|-------------|
| `CLAUDE.md` | Design-system rules for Figma-to-code workflow |
| `docs/SupportHub_Senior_PM_Advisory.md` | Phase 1 audit: critique, research synthesis, brand review |
| `docs/SupportHub_DesignSystem_Audit_and_Plan.md` | Design-system audit, token architecture, component plan |
| `docs/SupportHub_Flow_and_Usability_Resynthesis.md` | Flow analysis + usability re-synthesis |
| `knowledge/` | Learning-loop knowledge base (facts, rules, hypotheses) |

## Figma

- **File:** [HIFI PROTOTYPE](https://www.figma.com/design/YwGgM63nmWHDZq8Z7lW6xm/HIFI-PROTOTYPE)
- **Token collection:** `SupportHub Tokens` (50 variables)
- **Component library:** Button, Input, ListRow, StatCard, ProgressBar, NavTile, ConfirmationPanel (on the v2 page)

## Tech Stack

- React + TypeScript
- CSS custom properties (design tokens)
- Mobile-first

## Getting Started

```bash
npm install
npm run dev
```

## Audit Scores (baseline → current)

| Pillar | Before | After |
|--------|--------|-------|
| Overall | 65 | **72** |
| Accessibility | 44 | **75** |
| Token Architecture | 42 | **60** |
| Coverage | 50 | **69** |
