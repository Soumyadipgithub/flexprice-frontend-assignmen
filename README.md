# FlexPrice — Component Library (Storybook)

A hosted Storybook component library extracted from the [FlexPrice](https://github.com/flexprice/flexprice-front) usage-based billing app, built as the FlexPrice Frontend Intern take-home assignment.

**Author:** [Soumyadip Giri](https://github.com/Soumyadipgithub)

---

## Live Storybook

🔗 **[https://flexprice-frontend-assignmen.vercel.app](https://flexprice-frontend-assignmen.vercel.app/?path=/docs/introduction--docs)**

The Introduction page lists every component, every challenge solution, and the architectural decisions worth calling out. Deep-link straight to it: [/?path=/docs/introduction--docs](https://flexprice-frontend-assignmen.vercel.app/?path=/docs/introduction--docs).

---

## Quick Start

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static build → storybook-static/
npm test                 # Vitest (12 suites, 101 tests)
npm run dev              # the FlexPrice app on http://localhost:3000
```

---

## What's in here

The sidebar follows an atomic-design hierarchy:

- **Atoms** (7) — Button, Chip, Input, Select, Tooltip, Spinner, DateRangePicker
- **Molecules** (5) — DataTable, MetricCard, InvoiceStatusBadge, UsageBar, SearchBar
- **Organisms** (3) — SidebarNav, PricingTierTable, EmptyState
- **Advanced** — solutions to the three differentiator challenges (see below)

**Total: 16 component story files**, each with `args`, `argTypes`, JSDoc, and at least the Default + Variant + Empty/Error/Loading states the brief asks for.

---

## Three challenges

### Challenge A — Filter Store (Zustand + sessionStorage + URL fingerprint)

`src/lib/filterStore.ts` — a Zustand store that persists per-route filter state to `sessionStorage` and syncs only a 4-character fingerprint (`?f=…`) to the URL, so the page is bookmarkable without bloating the query string.

```ts
const filters = useFilterStore((s) => s.filtersByRoute['invoices'] ?? {});
const setFilter = useFilterStore((s) => s.setFilter);
setFilter('invoices', 'status', 'paid');
```

**See it live:** Storybook → *Advanced / Challenge A — Filter Store*.

### Challenge B — Virtualised DataTable

`src/stories/molecules/DataTable/DataTable.tsx` supports virtualisation via `@tanstack/react-virtual`. Only the visible window is rendered to the DOM; row height is configurable.

**See it live:** Storybook → *Molecules / DataTable / **Virtualised Ten Thousand*** (note: lives under DataTable, not Advanced — the brief asked for it as a DataTable feature, not a separate organism).

### Challenge C — Configurable Query Config

`src/lib/queryConfig.ts` — a `createQueryConfig` utility plus three named presets (`REALTIME`, `DEFAULT_PRESET`, `STATIC_PRESET`). Replaces scattered raw `staleTime` numbers with intent-named cache policies, so a grep for `STATIC_PRESET` lists every "rarely changes" query in the codebase.

**See it live:** Storybook → *Advanced / Challenge C — Query Config* (MDX docs page) + `src/lib/queryConfig.test.ts` (5 unit tests).

---

## Tests

| Type | Files | Count |
|---|---|---|
| Vitest unit (utilities) | `src/lib/format.test.ts`, `src/lib/status.test.ts`, `src/lib/queryConfig.test.ts`, `src/utils/errorMessage.test.ts` | 24 tests |
| RTL component | `src/components/atoms/Input/Input.test.tsx`, `src/stories/molecules/InvoiceStatusBadge/InvoiceStatusBadge.test.tsx`, `src/stories/molecules/UsageBar/UsageBar.test.tsx` | 22 tests |
| Storybook play (interaction) | inside Button, Input, SearchBar `*.stories.tsx` | 3 play tests |

`npm test` runs everything. **All 101 tests pass.**

> **Note:** `src/api/ai/orchestrator.test.ts` is excluded in `vitest.config.ts` because it requires a live Supabase env. It's pre-existing FlexPrice code, not part of this assignment.

---

## Architectural decisions worth calling out

1. **One source of truth for status colours** — `src/lib/status.ts` exposes `statusToVariant`. Every status pill in the app routes through it, so adding a new status is a one-line change.
2. **Generic `<DataTable<T>>`** — sorted, paginated, virtualisable. The PricingTierTable organism is a thin wrapper, proving the API holds up under composition.
3. **Query presets, not raw numbers** — `REALTIME` / `DEFAULT_PRESET` / `STATIC_PRESET` named cache policies. See *Advanced / Challenge C*.
4. **Filter state lives in sessionStorage, not the URL** — only a 4-char fingerprint goes to the URL. See *Advanced / Challenge A*.

---

## Project layout

```
src/
├── components/        # FlexPrice-shipped components (atoms documented in stories)
├── stories/           # New stories + new components for this assignment
│   ├── molecules/     # DataTable, MetricCard, InvoiceStatusBadge, UsageBar, SearchBar
│   ├── organisms/     # SidebarNav, PricingTierTable, EmptyState
│   ├── advanced/      # Challenges A and C
│   ├── _mocks/        # mock invoice + customer data used across stories
│   ├── Introduction.mdx
│   └── DesignTokens.mdx
├── lib/               # filterStore, queryConfig, format, status (+ tests)
└── utils/             # errorMessage (+ test)
```

---

## Stack

React 18 · TypeScript 5 · Vite 6 · Storybook 8 · Tailwind 3 · Radix UI · TanStack Query v5 · TanStack Virtual · Zustand 5 · Vitest 3 · Testing Library
