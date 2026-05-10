import type { Meta, StoryObj } from '@storybook/react';
import PricingTierTable, { type TierRow } from './PricingTierTable';

const graduated: TierRow[] = [
	{ id: 't1', upTo: 1_000, unitPrice: 0.05 },
	{ id: 't2', upTo: 10_000, unitPrice: 0.04 },
	{ id: 't3', upTo: 100_000, unitPrice: 0.025 },
	{ id: 't4', upTo: null, unitPrice: 0.015 },
];

const meta: Meta<typeof PricingTierTable> = {
	title: 'Organisms/PricingTierTable',
	component: PricingTierTable,
	tags: ['autodocs'],
	parameters: { layout: 'padded' },
	argTypes: {
		tiers: {
			control: 'object',
			description: 'Array of `TierRow` — each with `upTo` (null = unlimited), `unitPrice` and optional `flatFee`',
		},
		currency: { control: 'text', description: 'ISO currency code used to format the prices (default: USD)' },
	},
	decorators: [
		(Story) => (
			<div style={{ width: 560 }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type S = StoryObj<typeof PricingTierTable>;

export const Graduated: S = { args: { tiers: graduated } };

export const WithFlatFee: S = {
	args: {
		tiers: [
			{ id: 't1', upTo: 100, unitPrice: 0, flatFee: 49 },
			{ id: 't2', upTo: 1000, unitPrice: 0.05 },
			{ id: 't3', upTo: null, unitPrice: 0.03 },
		],
	},
};

export const Single: S = { args: { tiers: [{ id: 't1', upTo: null, unitPrice: 0.01 }] } };
