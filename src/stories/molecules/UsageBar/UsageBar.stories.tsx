import type { Meta, StoryObj } from '@storybook/react';
import UsageBar from './UsageBar';

const meta: Meta<typeof UsageBar> = {
	title: 'Molecules/UsageBar',
	component: UsageBar,
	tags: ['autodocs'],
	parameters: { layout: 'padded' },
	args: { used: 4200, entitled: 10000, unit: 'API calls' },
	argTypes: {
		used: {
			control: { type: 'number', min: 0, step: 100 },
			description: 'How many units the customer has consumed so far',
		},
		entitled: {
			control: { type: 'number', min: 1, step: 100 },
			description: 'How many units the customer is entitled to (the bar maxes at this value)',
		},
		unit: { control: 'text', description: 'Unit label appended to the count (e.g. "API calls", "GB")' },
	},
	decorators: [
		(Story) => (
			<div style={{ width: 360 }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type S = StoryObj<typeof UsageBar>;

export const Default: S = {};
export const Low: S = { args: { used: 120, entitled: 10000 } };
export const NearLimit: S = { args: { used: 8500, entitled: 10000 } };
export const OverLimit: S = { args: { used: 12300, entitled: 10000, unit: 'GB' } };
export const Empty: S = { args: { used: 0, entitled: 1000 } };
