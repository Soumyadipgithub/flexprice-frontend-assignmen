import { useEffect, useMemo } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import DataTable, { type ColumnDef } from '@/stories/molecules/DataTable/DataTable';
import SearchBar from '@/stories/molecules/SearchBar/SearchBar';
import InvoiceStatusBadge from '@/stories/molecules/InvoiceStatusBadge/InvoiceStatusBadge';
import Chip from '@/components/atoms/Chip/Chip';
import { Button } from '@/components/atoms/Button';
import { mockInvoices, type Invoice } from '@/stories/_mocks/data';
import { formatCurrency } from '@/lib/format';
import { useFilterStore, syncFingerprintToUrl } from '@/lib/filterStore';

const ROUTE = 'invoices';

const STATUSES: Invoice['status'][] = ['paid', 'draft', 'void', 'overdue'];

function FilterStoreDemo() {
	const filters = useFilterStore((s) => s.filtersByRoute[ROUTE] ?? {});
	const setFilter = useFilterStore((s) => s.setFilter);
	const resetFilters = useFilterStore((s) => s.resetFilters);

	useEffect(() => {
		syncFingerprintToUrl(filters);
	}, [filters]);

	const search = (filters.search as string) ?? '';
	const status = (filters.status as string) ?? 'all';

	const filtered = useMemo(() => {
		return mockInvoices.filter((inv) => {
			if (status !== 'all' && inv.status !== status) return false;
			if (search && !inv.customer.toLowerCase().includes(search.toLowerCase()) && !inv.id.includes(search)) return false;
			return true;
		});
	}, [search, status]);

	const cols: ColumnDef<Invoice>[] = [
		{ id: 'id', header: 'Invoice', cell: (r) => r.id, sortable: true, sortValue: (r) => r.id },
		{ id: 'customer', header: 'Customer', cell: (r) => r.customer, sortable: true, sortValue: (r) => r.customer },
		{
			id: 'amount',
			header: 'Amount',
			cell: (r) => formatCurrency(r.amount),
			className: 'text-right tabular-nums',
			headerClassName: 'text-right',
			sortable: true,
			sortValue: (r) => r.amount,
		},
		{ id: 'status', header: 'Status', cell: (r) => <InvoiceStatusBadge status={r.status} /> },
	];

	return (
		<div style={{ width: 760 }} className='space-y-3'>
			<div className='flex flex-wrap items-center gap-2'>
				<div style={{ width: 280 }}>
					<SearchBar
						defaultValue={search}
						placeholder='Search invoices…'
						debounceMs={150}
						onSearch={(q) => setFilter(ROUTE, 'search', q)}
					/>
				</div>
				<div className='flex items-center gap-1'>
					{(['all', ...STATUSES] as const).map((s) => (
						<button
							key={s}
							type='button'
							onClick={() => setFilter(ROUTE, 'status', s)}
							className={`rounded border px-2 py-1 text-xs capitalize ${status === s ? 'bg-foreground text-background' : 'bg-card hover:bg-muted'}`}>
							{s}
						</button>
					))}
				</div>
				<Button variant='outline' size='sm' onClick={() => resetFilters(ROUTE)}>
					Reset
				</Button>
			</div>
			<div className='flex items-center gap-2 text-xs text-muted-foreground'>
				<span>Active filters:</span>
				{Object.entries(filters).length === 0 ? (
					<span>none</span>
				) : (
					Object.entries(filters).map(([k, v]) => <Chip key={k} variant='info' label={`${k}: ${String(v)}`} />)
				)}
				<span className='ml-auto'>
					URL fingerprint:{' '}
					<code className='rounded bg-muted px-1'>
						?f={typeof window !== 'undefined' ? (new URLSearchParams(window.location.search).get('f') ?? '—') : '—'}
					</code>
				</span>
			</div>
			<DataTable<Invoice> data={filtered} columns={cols} getRowId={(r) => r.id} pageSize={8} />
		</div>
	);
}

const meta: Meta = {
	title: 'Advanced/Challenge A — Filter Store',
	tags: ['autodocs'],
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				component:
					'`useFilterStore` is a Zustand store that persists per-route filter state to ' +
					'`sessionStorage` and syncs only a 4-character fingerprint (`?f=…`) to the URL. ' +
					'API: `setFilter(route, key, value)` · `resetFilters(route)` · `getFilters(route)`. ' +
					'Refresh the page — your filters survive. Open in a new tab — the URL is short and shareable.',
			},
		},
		controls: { hideNoControlsWarning: true },
	},
	argTypes: {
		// This story is a wired demo, not a controllable component — no props to expose.
	},
};
export default meta;

/**
 * `useFilterStore` (Zustand) persists per-route filters to `sessionStorage` and
 * syncs only a 4-char fingerprint (`?f=…`) to the URL. Refresh the page — your
 * filters are restored. Open in a new tab — the URL is short and shareable.
 */
export const InvoicesFilteredTable: StoryObj = {
	render: () => <FilterStoreDemo />,
};
