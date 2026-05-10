import type { UseQueryOptions } from '@tanstack/react-query';

/**
 * Caching presets for `@tanstack/react-query`.
 *
 * **Why presets exist:** scattering raw `staleTime` / `gcTime` numbers across
 * dozens of `useQuery` call sites makes it impossible to reason about *what
 * kind of data* a screen is reading. Naming the intent (`REALTIME`, `DEFAULT`,
 * `STATIC`) keeps cache policy reviewable and testable.
 *
 * @example
 * ```ts
 * const opts = createQueryConfig(STATIC, { queryKey: ['plans'], queryFn: fetchPlans });
 * useQuery(opts);
 * ```
 */
export interface QueryPreset {
	staleTime: number;
	gcTime: number;
}

const MIN = 60 * 1000;

/** Server data that must always be fresh (e.g. live usage meters, in-flight invoices). */
export const REALTIME: QueryPreset = { staleTime: 0, gcTime: 1 * MIN };

/** Sensible default — refetch on focus after 5 min, retain in cache for 10 min. */
export const DEFAULT_PRESET: QueryPreset = { staleTime: 5 * MIN, gcTime: 10 * MIN };

/** Rarely-changing data (plan definitions, product catalogue, currency tables). */
export const STATIC_PRESET: QueryPreset = { staleTime: 30 * MIN, gcTime: 60 * MIN };

/**
 * Merge a preset with optional per-call-site overrides. Overrides win — caller
 * intent always trumps the preset (e.g. a "refresh now" button can pass
 * `staleTime: 0`).
 */
export function createQueryConfig<TData = unknown, TError = unknown>(
	preset: QueryPreset,
	overrides: Partial<UseQueryOptions<TData, TError>> = {},
): Partial<UseQueryOptions<TData, TError>> {
	return {
		staleTime: preset.staleTime,
		gcTime: preset.gcTime,
		...overrides,
	};
}
