import { describe, expect, it } from 'vitest';
import { statusToVariant, statusToLabel } from './status';

describe('statusToVariant', () => {
	it('maps paid/active to success', () => {
		expect(statusToVariant('paid')).toBe('success');
		expect(statusToVariant('active')).toBe('success');
	});

	it('maps overdue/failed/cancelled to failed', () => {
		expect(statusToVariant('overdue')).toBe('failed');
		expect(statusToVariant('failed')).toBe('failed');
		expect(statusToVariant('cancelled')).toBe('failed');
	});

	it('maps draft/pending to warning', () => {
		expect(statusToVariant('pending')).toBe('warning');
		expect(statusToVariant('draft')).toBe('warning');
	});

	it('falls back to info for unknown statuses', () => {
		expect(statusToVariant('foobar')).toBe('info');
	});

	it('is case-insensitive', () => {
		expect(statusToVariant('PAID')).toBe('success');
		expect(statusToVariant('Active')).toBe('success');
	});
});

describe('statusToLabel', () => {
	it('title-cases the status', () => {
		expect(statusToLabel('paid')).toBe('Paid');
		expect(statusToLabel('OVERDUE')).toBe('Overdue');
	});

	it('returns Unknown for empty', () => {
		expect(statusToLabel('')).toBe('Unknown');
	});
});
