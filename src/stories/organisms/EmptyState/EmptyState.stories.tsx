import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Inbox, FileText, AlertCircle } from 'lucide-react';
import EmptyState from './EmptyState';

const meta: Meta<typeof EmptyState> = {
	title: 'Organisms/EmptyState',
	component: EmptyState,
	tags: ['autodocs'],
	parameters: { layout: 'padded' },
	argTypes: {
		headline: { control: 'text', description: 'Main heading shown in the empty state' },
		subtext: { control: 'text', description: 'Supporting copy under the headline' },
		icon: { control: false, description: 'Lucide (or any) icon node displayed above the headline' },
		cta: { control: 'object', description: 'Optional `{ label, onClick }` for the primary action button' },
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
type S = StoryObj<typeof EmptyState>;

export const Default: S = {
	args: {
		icon: <Inbox size={20} />,
		headline: 'No invoices yet',
		subtext: 'Once a customer is billed, their invoices will appear here.',
		cta: { label: 'Create invoice', onClick: fn() },
	},
};

export const NoCTA: S = {
	args: {
		icon: <FileText size={20} />,
		headline: 'All caught up',
		subtext: 'You have no overdue items. Nice work.',
	},
};

export const ErrorState: S = {
	args: {
		icon: <AlertCircle size={20} />,
		headline: 'Could not load data',
		subtext: 'There was a problem fetching invoices. Please try again.',
		cta: { label: 'Retry', onClick: fn() },
	},
};
