export interface Customer {
	id: string;
	name: string;
	email: string;
	plan: string;
	status: 'active' | 'archived';
	mrr: number;
}

export interface Invoice {
	id: string;
	customer: string;
	amount: number;
	status: 'paid' | 'draft' | 'void' | 'overdue';
	issuedOn: string;
}

export interface Plan {
	id: string;
	name: string;
	priceMonthly: number;
	subscribers: number;
	status: 'active' | 'archived';
}

export const mockCustomers: Customer[] = Array.from({ length: 12 }).map((_, i) => ({
	id: `cust_${i + 1}`,
	name: [
		'Acme Corp',
		'Globex',
		'Initech',
		'Umbrella',
		'Stark Inc',
		'Wayne Enterprises',
		'Hooli',
		'Pied Piper',
		'Soylent',
		'Tyrell',
		'Cyberdyne',
		'Massive Dynamic',
	][i],
	email: `billing${i + 1}@example.com`,
	plan: ['Starter', 'Growth', 'Scale', 'Enterprise'][i % 4],
	status: i % 5 === 0 ? 'archived' : 'active',
	mrr: 199 + i * 137,
}));

export const mockInvoices: Invoice[] = Array.from({ length: 24 }).map((_, i) => ({
	id: `inv_${1000 + i}`,
	customer: mockCustomers[i % mockCustomers.length].name,
	amount: Math.round((100 + Math.random() * 4900) * 100) / 100,
	status: (['paid', 'paid', 'paid', 'draft', 'overdue', 'void'] as const)[i % 6],
	issuedOn: new Date(2025, 4, (i % 28) + 1).toISOString().slice(0, 10),
}));

export const mockPlans: Plan[] = [
	{ id: 'plan_starter', name: 'Starter', priceMonthly: 29, subscribers: 142, status: 'active' },
	{ id: 'plan_growth', name: 'Growth', priceMonthly: 99, subscribers: 87, status: 'active' },
	{ id: 'plan_scale', name: 'Scale', priceMonthly: 299, subscribers: 31, status: 'active' },
	{ id: 'plan_enterprise', name: 'Enterprise', priceMonthly: 999, subscribers: 8, status: 'active' },
	{ id: 'plan_legacy', name: 'Legacy', priceMonthly: 49, subscribers: 12, status: 'archived' },
];

/** Generate N customers — used by the virtual list demo. */
export const generateCustomers = (n: number): Customer[] =>
	Array.from({ length: n }).map((_, i) => ({
		id: `cust_${i + 1}`,
		name: `Customer ${i + 1}`,
		email: `c${i + 1}@example.com`,
		plan: ['Starter', 'Growth', 'Scale', 'Enterprise'][i % 4],
		status: i % 7 === 0 ? 'archived' : 'active',
		mrr: 99 + (i % 50) * 17,
	}));
