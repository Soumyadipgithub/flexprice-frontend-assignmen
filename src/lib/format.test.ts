import { describe, expect, it } from 'vitest';
import { formatCurrency, calcTierPrice } from './format';

describe('formatCurrency', () => {
	it('formats USD with two decimals by default', () => {
		expect(formatCurrency(1234.5)).toBe('$1,234.50');
	});

	it('handles zero', () => {
		expect(formatCurrency(0)).toBe('$0.00');
	});

	it('switches currency and locale', () => {
		const inr = formatCurrency(99, { currency: 'INR', locale: 'en-IN' });
		expect(inr).toContain('99');
		expect(inr).toMatch(/₹|INR/);
	});

	it('returns em-dash for NaN', () => {
		expect(formatCurrency(NaN)).toBe('—');
	});
});

describe('calcTierPrice', () => {
	const graduated = [
		{ upTo: 1_000, unitPrice: 0.05 },
		{ upTo: 10_000, unitPrice: 0.04 },
		{ upTo: null, unitPrice: 0.025 },
	];

	it('returns 0 for zero units', () => {
		expect(calcTierPrice(0, graduated)).toBe(0);
	});

	it('charges first tier rate for units within first tier', () => {
		expect(calcTierPrice(500, graduated)).toBe(25); // 500 * 0.05
	});

	it('graduates across tiers correctly', () => {
		// 1000 @ 0.05 + 1000 @ 0.04 = 50 + 40 = 90
		expect(calcTierPrice(2000, graduated)).toBe(90);
	});

	it('uses unbounded last tier for very large quantities', () => {
		// 1000 * 0.05 + 9000 * 0.04 + 90_000 * 0.025 = 50 + 360 + 2250 = 2660
		expect(calcTierPrice(100_000, graduated)).toBe(2660);
	});
});
