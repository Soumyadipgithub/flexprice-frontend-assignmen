import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type FilterValue = string | number | boolean | string[] | null;

interface RouteFilterState {
	[key: string]: FilterValue;
}

interface FilterStore {
	filtersByRoute: Record<string, RouteFilterState>;
	setFilter: (route: string, key: string, value: FilterValue) => void;
	resetFilters: (route: string) => void;
	getFilters: (route: string) => RouteFilterState;
}

/**
 * Global filter store (Challenge A).
 *
 * Persists per-route filter state to `sessionStorage` so navigation away and
 * back keeps the user's filters intact, **without** dumping every key into the
 * URL query string.
 *
 * The URL still gets a 4-char fingerprint (`?f=…`) via `syncFingerprintToUrl`
 * so a page is bookmarkable / shareable in spirit, but free of bloat.
 */
export const useFilterStore = create<FilterStore>()(
	persist(
		(set, get) => ({
			filtersByRoute: {},
			setFilter: (route, key, value) =>
				set((s) => ({
					filtersByRoute: {
						...s.filtersByRoute,
						[route]: { ...(s.filtersByRoute[route] ?? {}), [key]: value },
					},
				})),
			resetFilters: (route) =>
				set((s) => {
					const next = { ...s.filtersByRoute };
					delete next[route];
					return { filtersByRoute: next };
				}),
			getFilters: (route) => get().filtersByRoute[route] ?? {},
		}),
		{
			name: 'flexprice:filters',
			storage: createJSONStorage(() => sessionStorage),
		},
	),
);

/**
 * Stable 32-bit FNV-1a hash → base36 — produces a short, deterministic
 * fingerprint we can drop into the URL. Order-insensitive: we sort keys first
 * so `{a:1,b:2}` and `{b:2,a:1}` produce the same hash.
 */
export function fingerprintFilters(filters: RouteFilterState): string {
	const ordered = Object.keys(filters)
		.sort()
		.reduce<RouteFilterState>((acc, k) => ({ ...acc, [k]: filters[k] }), {});
	const json = JSON.stringify(ordered);
	let hash = 0x811c9dc5;
	for (let i = 0; i < json.length; i++) {
		hash ^= json.charCodeAt(i);
		hash = Math.imul(hash, 0x01000193);
	}
	return (hash >>> 0).toString(36).padStart(4, '0').slice(0, 4);
}

/** Sync just the fingerprint to the URL so the page is bookmark-friendly. */
export function syncFingerprintToUrl(filters: RouteFilterState): void {
	if (typeof window === 'undefined') return;
	const fp = fingerprintFilters(filters);
	const url = new URL(window.location.href);
	if (Object.keys(filters).length === 0) {
		url.searchParams.delete('f');
	} else {
		url.searchParams.set('f', fp);
	}
	window.history.replaceState(null, '', url.toString());
}
