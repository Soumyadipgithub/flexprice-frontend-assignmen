import { describe, expect, it } from 'vitest';
import { createQueryConfig, REALTIME, DEFAULT_PRESET, STATIC_PRESET } from './queryConfig';

describe('createQueryConfig', () => {
	it('uses preset values when no overrides are passed', () => {
		const config = createQueryConfig(DEFAULT_PRESET);
		expect(config.staleTime).toBe(5 * 60_000);
		expect(config.gcTime).toBe(10 * 60_000);
	});

	it('overrides win over preset values', () => {
		const config = createQueryConfig(STATIC_PRESET, { staleTime: 0 });
		expect(config.staleTime).toBe(0);
		expect(config.gcTime).toBe(60 * 60_000);
	});

	it('REALTIME preset has zero stale time', () => {
		expect(REALTIME.staleTime).toBe(0);
	});

	it('STATIC preset retains data for at least 30 minutes', () => {
		expect(STATIC_PRESET.staleTime).toBeGreaterThanOrEqual(30 * 60_000);
	});

	it('merges arbitrary react-query options through', () => {
		const config = createQueryConfig(DEFAULT_PRESET, {
			queryKey: ['plans'],
			retry: 3,
		});
		expect(config.queryKey).toEqual(['plans']);
		expect(config.retry).toBe(3);
	});
});
