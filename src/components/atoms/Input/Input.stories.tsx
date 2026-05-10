import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { fn, expect, userEvent, within } from '@storybook/test';
import Input from './Input';

/** Standard form text field. Supports labels, errors, prefix/suffix slots, and numeric variants. */
const meta: Meta<typeof Input> = {
	title: 'Atoms/Input',
	component: Input,
	tags: ['autodocs'],
	parameters: { layout: 'padded' },
	args: { placeholder: 'Type something…', onChange: fn() },
	argTypes: {
		variant: { control: 'select', options: ['text', 'number', 'formatted-number', 'integer'] },
		size: { control: 'select', options: ['default', 'sm', 'lg'] },
		disabled: { control: 'boolean' },
	},
	decorators: [
		(Story) => (
			<div style={{ width: 320 }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type S = StoryObj<typeof Input>;

export const Default: S = {};
export const WithLabel: S = { args: { label: 'Customer name', placeholder: 'e.g. Acme Corp' } };
export const WithError: S = {
	args: { label: 'Email', placeholder: 'you@company.com', error: 'Email is required', value: '' },
};
export const Disabled: S = { args: { label: 'Locked', value: 'Cannot edit', disabled: true } };

function CurrencyPrefixDemo(args: Record<string, unknown>) {
	const [val, setVal] = useState('99.99');
	return <Input {...args} value={val} onChange={setVal} />;
}

export const CurrencyPrefix: S = {
	render: (args) => <CurrencyPrefixDemo {...args} />,
	args: { label: 'Price', variant: 'formatted-number', inputPrefix: <span className='text-sm text-muted-foreground'>$</span> },
};

export const Description: S = {
	args: { label: 'Plan slug', description: 'Used in URLs and API calls. Lowercase, no spaces.' },
};

export const TypingInteraction: S = {
	args: { label: 'Search' },
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByLabelText(/search/i);
		await userEvent.type(input, 'hello');
		await expect(args.onChange).toHaveBeenCalled();
	},
};
