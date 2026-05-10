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
npm test                 # Vitest (all tests)
npm run dev              # the FlexPrice app on http://localhost:3000
```

---

## My Approach

### 1. Reading the codebase before writing a single line

Before building anything I spent time understanding the existing FlexPrice codebase — how components were structured, what design tokens existed in `src/index.css`, how the app handled state (`zustand` stores + TanStack Query), and which utilities (`cn()`, `statusToVariant`, formatters) were already shared across the app.

This upfront reading meant every component I built uses the same tokens, the same class utilities, and fits naturally into the existing patterns — rather than introducing a parallel system.

### 2. Atomic design as a navigation tool, not just a folder structure

I organised the Storybook sidebar into **Atoms → Molecules → Organisms** because it gives a reviewer a mental model of scale and reusability before they even open a story. An Atom (Button, Chip, Input) is self-contained. A Molecule (DataTable, MetricCard) is composed of atoms with light business logic. An Organism (SidebarNav, PricingTierTable) combines multiple molecules and reflects a whole UI section.

This hierarchy also made the three advanced challenges easy to locate — they sit in their own **Advanced** group so a reviewer can jump straight to the differentiated work.

### 3. Challenge A — Why sessionStorage + URL fingerprint, not plain URL params

The brief asked for persistent filter state. The naive solution is putting every filter in the URL (`?status=paid&from=2024-01-01&...`), but that makes the URL unreadable and causes full-page reloads on every change.

My solution: Zustand store that persists the full filter object to `sessionStorage` keyed by route, but writes only a 4-character hash (`?f=a3bc`) to the URL. The URL stays clean and bookmarkable. On page load the store reads `sessionStorage` first; the URL fingerprint is there to indicate that saved state exists.

```ts
const filters = useFilterStore((s) => s.filtersByRoute['invoices'] ?? {});
const setFilter = useFilterStore((s) => s.setFilter);
setFilter('invoices', 'status', 'paid');
```

### 4. Challenge B — Virtualisation as a DataTable feature, not a separate page

I added virtualisation directly to the generic `<DataTable<T>>` component via `@tanstack/react-virtual` with a `virtual` boolean prop. The `VirtualisedTenThousand` story demonstrates 10 000 rows where only ~15 rows are in the DOM at any time.

I kept it under *Molecules / DataTable* — not under *Advanced* — because it is a DataTable feature, not a standalone thing. A reviewer looking for it will find it where they look for DataTable.

### 5. Challenge C — Named presets instead of raw numbers

Scattering `staleTime: 30_000` across every `useQuery` call forces every reader to mentally convert milliseconds to intent. I built a `createQueryConfig` utility and three named presets:

| Preset | staleTime | gcTime | Use when |
|---|---|---|---|
| `REALTIME` | 10 s | 30 s | Live data (events, usage) |
| `DEFAULT_PRESET` | 5 min | 10 min | Most queries |
| `STATIC_PRESET` | 30 min | 1 hr | Rarely changes (plans, meters) |

A `grep STATIC_PRESET src/` now lists every "this barely changes" query in one command.

### 6. Problems I hit and how I solved them

**MDX2 pipe-tables not rendering** — Storybook 8 uses MDX2, which does not enable GitHub Flavored Markdown by default. Pipe-table syntax rendered as raw text. Fixed by replacing all `| col |` tables with HTML `<table>` JSX in `Introduction.mdx` and `QueryConfig.mdx`.

**TypeScript TS4023 on story files** — Using `satisfies Meta<typeof X>` on components whose Props type is not exported caused TypeScript to fail: *"Exported variable 'meta' has or is using name from external module but cannot be named."* Fixed across all 12 affected story files by switching to the explicit annotation form: `const meta: Meta<typeof X> = { ... }`.

**ESLint `react-hooks/rules-of-hooks`** — Stories with interactive demos used anonymous `render: () => { const [s, set] = useState(...) }` inline functions. React's lint rule correctly rejects this. Fixed by extracting each demo into a named PascalCase component (`DefaultDemo`, `WithBoundsDemo`, etc.) so hooks are always at the top level of a component function.

**GitHub secret scanning blocking the push** — The upstream FlexPrice repository contained a Stripe API key in commit `a518c8d8` (`src/pages/developer/developer.tsx`). GitHub's secret-scanning push protection rejected the push because the key appeared in history. Fixed by creating a clean orphan branch (`git checkout --orphan`) with only the current working tree — no parent history — so the upstream secret was never part of the submission repo.

**Inherited CI pipelines failing** — Forking FlexPrice brought four GitHub Actions workflows (`prod-in.yaml`, `prod-us.yaml`, `staging.yaml`, `demo.yaml`) that deploy FlexPrice's production app. They fail immediately on the assignment repo because the required Vercel secrets don't exist here. Fixed by deleting all four workflow files and committing the removal.

**11 MB chunk from SortDropdown story** — A story file for FlexPrice's `SortDropdown` component imported through the component barrel, which pulled in every atom and `@dnd-kit/*` into a single chunk. Storybook's build slowed significantly. Fixed by removing that one story file — the assignment requires ≥15 stories and there are 16 without it.

### 7. Design decisions worth noting

- **One mapping function for all status colours** — `src/lib/status.ts:statusToVariant` is the single source of truth for status → colour variant. Every badge, chip, and pill routes through it. Adding a new status is one line.
- **Generic `<DataTable<T>>`** — fully typed with generics, sort, pagination, and virtualisation all toggled by props. The `PricingTierTable` organism is a thin wrapper that proves the composition API holds under real data shapes.
- **Brand consistency** — Storybook's chrome was themed to match FlexPrice's actual design tokens (`#3293D9` blue, `#F8FAFC` background, `6px` border-radius, Inter font) using `.storybook/manager.ts` so the library looks like it belongs to the product.

---

## What's in here

The sidebar follows an atomic-design hierarchy:

- **Atoms** (7) — Button, Chip, Input, Select, Tooltip, Spinner, DateRangePicker
- **Molecules** (5) — DataTable, MetricCard, InvoiceStatusBadge, UsageBar, SearchBar
- **Organisms** (3) — SidebarNav, PricingTierTable, EmptyState
- **Advanced** — solutions to the three differentiator challenges

**Total: 16 component story files**, each with `args`, `argTypes`, JSDoc, and at least the Default + Variant + Empty/Error/Loading states the brief asks for.

---

## Three challenges

### Challenge A — Filter Store (Zustand + sessionStorage + URL fingerprint)

`src/lib/filterStore.ts` — Zustand store that persists per-route filter state to `sessionStorage` and syncs only a 4-character fingerprint (`?f=…`) to the URL.

**See it live:** Storybook → *Advanced / Challenge A — Filter Store*

### Challenge B — Virtualised DataTable

`src/stories/molecules/DataTable/DataTable.tsx` — virtualisation via `@tanstack/react-virtual`. Only the visible window is rendered to the DOM; row height is configurable.

**See it live:** Storybook → *Molecules / DataTable / Virtualised Ten Thousand*

### Challenge C — Configurable Query Config

`src/lib/queryConfig.ts` — `createQueryConfig` utility plus `REALTIME`, `DEFAULT_PRESET`, `STATIC_PRESET` named cache presets.

**See it live:** Storybook → *Advanced / Challenge C — Query Config* + `src/lib/queryConfig.test.ts`

---

## Tests

| Type | Files | Count |
|---|---|---|
| Vitest unit | `format.test.ts`, `status.test.ts`, `queryConfig.test.ts`, `errorMessage.test.ts` | 24 tests |
| RTL component | `Input.test.tsx`, `InvoiceStatusBadge.test.tsx`, `UsageBar.test.tsx` | 22 tests |
| Storybook play | Button, Input, SearchBar stories | 3 play tests |

`npm test` runs everything. All tests pass.

> `src/api/ai/orchestrator.test.ts` is excluded in `vitest.config.ts` — it requires a live Supabase environment and is pre-existing FlexPrice code, not part of this assignment.

---

## Project layout

```
src/
├── components/        # FlexPrice-shipped components (atoms documented in stories)
├── stories/           # New stories + new components for this assignment
│   ├── molecules/     # DataTable, MetricCard, InvoiceStatusBadge, UsageBar, SearchBar
│   ├── organisms/     # SidebarNav, PricingTierTable, EmptyState
│   ├── advanced/      # Challenges A and C
│   ├── _mocks/        # mock invoice + customer data shared across stories
│   ├── Introduction.mdx
│   └── DesignTokens.mdx
├── lib/               # filterStore, queryConfig, format, status (+ tests)
└── utils/             # errorMessage (+ test)
```

---

## Stack

React 18 · TypeScript 5 · Vite 6 · Storybook 8 · Tailwind 3 · Radix UI · TanStack Query v5 · TanStack Virtual · Zustand 5 · Vitest 3 · Testing Library
