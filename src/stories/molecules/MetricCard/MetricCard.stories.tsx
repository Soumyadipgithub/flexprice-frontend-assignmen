import type { Meta, StoryObj } from '@storybook/react';
import MetricCard from './MetricCard';

const meta = {
	title: 'Molecules/MetricCard',
	component: MetricCard,
	tags: ['autodocs'],
	parameters: { layout: 'centered' },
	args: { label: 'MRR', value: '$24,318', delta: '+12.4%', trend: 'up', caption: 'vs. last 30d' },
	argTypes: {
		trend: { control: 'select', options: ['up', 'down', 'flat'] },
	},
} satisfies Meta<typeof MetricCard>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = {};
export const TrendUp: S = { args: { label: 'New customers', value: 42, delta: '+8', trend: 'up', caption: 'this week' } };
export const TrendDown: S = { args: { label: 'Churned', value: 7, delta: '-3', trend: 'down', caption: 'this week' } };
export const Flat: S = { args: { label: 'Active plans', value: 4, trend: 'flat', caption: 'no change' } };
export const NoDelta: S = { args: { label: 'Total revenue', value: '$1.42M', delta: undefined, caption: undefined } };
