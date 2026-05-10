import { FC } from 'react';
import DataTable, { type ColumnDef } from '@/stories/molecules/DataTable/DataTable';
import { formatCurrency, type PricingTier } from '@/lib/format';

export interface TierRow extends PricingTier {
	id: string;
}

export interface PricingTierTableProps {
	tiers: TierRow[];
	currency?: string;
	mode?: 'graduated' | 'tiered';
}

/**
 * `PricingTierTable` — renders graduated/tiered pricing as a readable table.
 *
 * Implementation note: this organism is a thin composition over the generic
 * `<DataTable<T>>` molecule. That's deliberate — every table in FlexPrice
 * routes through one component, so column behaviour, sort, and skeleton state
 * stay consistent for free.
 */
const PricingTierTable: FC<PricingTierTableProps> = ({ tiers, currency = 'USD', mode = 'graduated' }) => {
	const cols: ColumnDef<TierRow>[] = [
		{ id: 'range', header: 'Units', cell: (row) => formatRange(row, tiers) },
		{
			id: 'unitPrice',
			header: 'Per unit',
			cell: (r) => formatCurrency(r.unitPrice, { currency, minimumFractionDigits: 4 }),
			className: 'text-right tabular-nums',
			headerClassName: 'text-right',
		},
		{
			id: 'flatFee',
			header: 'Flat fee',
			cell: (r) => (r.flatFee ? formatCurrency(r.flatFee, { currency }) : '—'),
			className: 'text-right tabular-nums',
			headerClassName: 'text-right',
		},
	];

	return (
		<div className='space-y-2'>
			<div className='text-xs uppercase tracking-wide text-muted-foreground'>
				{mode === 'graduated' ? 'Graduated pricing' : 'Tiered pricing'}
			</div>
			<DataTable<TierRow> data={tiers} columns={cols} getRowId={(r) => r.id} />
		</div>
	);
};

const formatRange = (row: TierRow, all: TierRow[]): string => {
	const i = all.findIndex((t) => t.id === row.id);
	const prev = i > 0 ? (all[i - 1].upTo ?? 0) : 0;
	const start = (prev + (i === 0 ? 0 : 1)).toLocaleString();
	const end = row.upTo === null ? '∞' : row.upTo.toLocaleString();
	return `${start} – ${end}`;
};

export default PricingTierTable;
