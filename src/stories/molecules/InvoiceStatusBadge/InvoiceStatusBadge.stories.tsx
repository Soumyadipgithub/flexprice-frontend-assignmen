import type { Meta, StoryObj } from '@storybook/react';
import InvoiceStatusBadge from './InvoiceStatusBadge';

const meta: Meta<typeof InvoiceStatusBadge> = {
	title: 'Molecules/InvoiceStatusBadge',
	component: InvoiceStatusBadge,
	tags: ['autodocs'],
	parameters: { layout: 'centered' },
	args: { status: 'paid' },
	argTypes: { status: { control: 'select', options: ['paid', 'draft', 'void', 'overdue', 'pending'] } },
};
export default meta;
type S = StoryObj<typeof InvoiceStatusBadge>;

export const Paid: S = { args: { status: 'paid' } };
export const Draft: S = { args: { status: 'draft' } };
export const Void: S = { args: { status: 'void' } };
export const Overdue: S = { args: { status: 'overdue' } };
export const Pending: S = { args: { status: 'pending' } };
export const UnknownStatus: S = { args: { status: 'foobar' } };
