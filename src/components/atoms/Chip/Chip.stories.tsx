import type { Meta, StoryObj } from '@storybook/react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import Chip from './Chip';

/** `Chip` displays a short status or category tag. */
const meta: Meta<typeof Chip> = {
	title: 'Atoms/Chip',
	component: Chip,
	tags: ['autodocs'],
	parameters: { layout: 'centered' },
	args: { label: 'Active' },
	argTypes: {
		variant: { control: 'select', options: ['default', 'success', 'warning', 'failed', 'info'] },
	},
};
export default meta;
type S = StoryObj<typeof Chip>;

export const Default: S = {};
export const Success: S = { args: { variant: 'success', label: 'Paid', icon: <CheckCircle2 size={12} /> } };
export const Warning: S = { args: { variant: 'warning', label: 'Pending', icon: <AlertTriangle size={12} /> } };
export const Failed: S = { args: { variant: 'failed', label: 'Overdue' } };
export const Info: S = { args: { variant: 'info', label: 'Draft' } };
export const Disabled: S = { args: { label: 'Archived', disabled: true, variant: 'default' } };
export const Clickable: S = { args: { label: 'Click me', variant: 'info', onClick: () => alert('clicked') } };
