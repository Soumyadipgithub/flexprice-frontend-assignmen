export interface CurrencyFormatOptions {
	currency?: string;
	locale?: string;
	minimumFractionDigits?: number;
}

/**
 * Format a numeric amount (in major units, e.g. dollars, not cents) into a localised currency string.
 */
export const formatCurrency = (amount: number, options: CurrencyFormatOptions = {}): string => {
	const { currency = 'USD', locale = 'en-US', minimumFractionDigits = 2 } = options;
	if (Number.isNaN(amount) || !Number.isFinite(amount)) return '—';
	return new Intl.NumberFormat(locale, {
		style: 'currency',
		currency,
		minimumFractionDigits,
	}).format(amount);
};

export interface PricingTier {
	upTo: number | null;
	unitPrice: number;
	flatFee?: number;
}

/**
 * Calculate graduated pricing total for a given number of units across a tier ladder.
 * `upTo: null` means the tier extends to infinity.
 */
export const calcTierPrice = (units: number, tiers: PricingTier[]): number => {
	if (units <= 0 || tiers.length === 0) return 0;
	let remaining = units;
	let previousCap = 0;
	let total = 0;
	for (const tier of tiers) {
		const cap = tier.upTo ?? Infinity;
		const slice = Math.max(0, Math.min(remaining, cap - previousCap));
		total += slice * tier.unitPrice + (tier.flatFee ?? 0);
		remaining -= slice;
		previousCap = cap;
		if (remaining <= 0) break;
	}
	return Number(total.toFixed(2));
};
