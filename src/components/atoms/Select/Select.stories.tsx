import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Select } from './index';

/** Single-select dropdown built on Radix Select. */
const meta: Meta<typeof Select> = {
	title: 'Atoms/Select',
	component: Select,
	tags: ['autodocs'],
	parameters: { layout: 'padded' },
	args: {
		placeholder: 'Choose a plan',
		onChange: fn(),
		options: [
			{ value: 'starter', label: 'Starter', description: '$29/mo' },
			{ value: 'growth', label: 'Growth', description: '$99/mo' },
			{ value: 'scale', label: 'Scale', description: '$299/mo' },
			{ value: 'enterprise', label: 'Enterprise', description: 'Custom pricing' },
		],
	},
	argTypes: {
		label: { control: 'text', description: 'Field label shown above the trigger' },
		placeholder: { control: 'text', description: 'Placeholder shown when no value is selected' },
		required: { control: 'boolean', description: 'Marks the field as required (shows *)' },
		disabled: { control: 'boolean', description: 'Disables interaction' },
		error: { control: 'text', description: 'Validation error shown below the field' },
		isRadio: { control: 'boolean', description: 'Renders as a radio-style picker instead of a dropdown' },
		value: { control: 'text', description: 'Controlled selected value' },
		onChange: { action: 'changed', description: 'Fires with the selected option value' },
	},
	decorators: [
		(Story) => (
			<div style={{ width: 280 }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type S = StoryObj<typeof Select>;

export const Default: S = {};
export const WithLabel: S = { args: { label: 'Pricing plan', required: true } };
export const WithError: S = { args: { label: 'Pricing plan', error: 'Please select a plan' } };
export const Disabled: S = { args: { label: 'Pricing plan', disabled: true, value: 'growth' } };
export const RadioStyle: S = { args: { label: 'Pricing plan', isRadio: true } };
