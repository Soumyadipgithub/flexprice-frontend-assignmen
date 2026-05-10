import type { Meta, StoryObj } from '@storybook/react';
import { useMemo } from 'react';
import DataTable, { type ColumnDef } from './DataTable';
import InvoiceStatusBadge from '@/stories/molecules/InvoiceStatusBadge/InvoiceStatusBadge';
import { mockInvoices, generateCustomers, type Invoice, type Customer } from '@/stories/_mocks/data';
import { formatCurrency } from '@/lib/format';

/** Generic, sortable, paginatable, virtualisable table. */
const meta: Meta<any> = {
	title: 'Molecules/DataTable',
	component: DataTable as any,
	tags: ['autodocs'],
	parameters: { layout: 'padded' },
	argTypes: {
		loading: { control: 'boolean', description: 'Shows a skeleton state while data is fetching' },
		pageSize: {
			control: { type: 'number', min: 1, max: 50 },
			description: 'Rows per page (ignored when `virtual` is true)',
		},
		virtual: {
			control: 'boolean',
			description: 'Enables virtualisation via @tanstack/react-virtual — see Challenge B',
		},
		rowHeight: {
			control: { type: 'number', min: 24, max: 120 },
			description: 'Estimated row height in px (used by virtualiser)',
		},
		maxHeight: {
			control: { type: 'number', min: 200, max: 1200 },
			description: 'Max scrollable height when virtualised',
		},
	},
	decorators: [
		(Story) => (
			<div style={{ width: 720 }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type S = StoryObj<any>;

const invoiceCols: ColumnDef<Invoice>[] = [
	{ id: 'id', header: 'Invoice', cell: (r) => r.id, sortable: true, sortValue: (r) => r.id },
	{ id: 'customer', header: 'Customer', cell: (r) => r.customer, sortable: true, sortValue: (r) => r.customer },
	{
		id: 'amount',
		header: 'Amount',
		cell: (r) => formatCurrency(r.amount),
		sortable: true,
		sortValue: (r) => r.amount,
		className: 'text-right tabular-nums',
		headerClassName: 'text-right',
	},
	{ id: 'status', header: 'Status', cell: (r) => <InvoiceStatusBadge status={r.status} /> },
	{ id: 'issuedOn', header: 'Issued', cell: (r) => r.issuedOn, sortable: true, sortValue: (r) => r.issuedOn },
];

export const Default: S = {
	args: {
		data: mockInvoices,
		columns: invoiceCols,
		getRowId: (r: Invoice) => r.id,
		pageSize: 8,
	},
};

export const Loading: S = { args: { ...Default.args!, loading: true } };

export const Empty: S = { args: { ...Default.args!, data: [] } };

export const CustomEmptyState: S = {
	args: {
		...Default.args!,
		data: [],
		emptyState: (
			<div className='flex flex-col items-center gap-2 py-8 text-center'>
				<div className='text-sm font-medium'>No invoices yet</div>
				<div className='text-xs text-muted-foreground'>Once you start billing, invoices will appear here.</div>
			</div>
		),
	},
};

function VirtualisedTenThousandDemo() {
	const rows = useMemo(() => generateCustomers(10_000), []);
	const cols: ColumnDef<Customer>[] = [
		{ id: 'id', header: 'ID', cell: (r) => r.id, sortable: true, sortValue: (r) => r.id, className: 'font-mono text-xs' },
		{ id: 'name', header: 'Name', cell: (r) => r.name, sortable: true, sortValue: (r) => r.name },
		{ id: 'email', header: 'Email', cell: (r) => r.email },
		{ id: 'plan', header: 'Plan', cell: (r) => r.plan },
		{
			id: 'mrr',
			header: 'MRR',
			cell: (r) => formatCurrency(r.mrr),
			className: 'text-right tabular-nums',
			headerClassName: 'text-right',
			sortable: true,
			sortValue: (r) => r.mrr,
		},
	];
	return (
		<div style={{ width: 880 }}>
			<div className='mb-2 text-xs text-muted-foreground'>
				{rows.length.toLocaleString()} rows • only the visible window is rendered to the DOM.
			</div>
			<DataTable<Customer> data={rows} columns={cols} getRowId={(r) => r.id} virtual rowHeight={40} maxHeight={480} />
		</div>
	);
}

/** Challenge B — 10,000 rows rendered via `@tanstack/react-virtual`. */
export const VirtualisedTenThousand: S = {
	render: () => <VirtualisedTenThousandDemo />,
};
