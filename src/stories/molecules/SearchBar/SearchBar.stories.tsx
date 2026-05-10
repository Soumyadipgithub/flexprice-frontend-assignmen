import type { Meta, StoryObj } from '@storybook/react';
import { fn, expect, userEvent, within, waitFor } from '@storybook/test';
import SearchBar from './SearchBar';

const meta: Meta<typeof SearchBar> = {
	title: 'Molecules/SearchBar',
	component: SearchBar,
	tags: ['autodocs'],
	parameters: { layout: 'padded' },
	args: { onSearch: fn(), placeholder: 'Search customers…' },
	argTypes: {
		placeholder: { control: 'text', description: 'Placeholder text for the input' },
		debounceMs: {
			control: { type: 'number', min: 0, max: 1000, step: 50 },
			description: 'Delay (ms) before `onSearch` fires after the user stops typing',
		},
		defaultValue: { control: 'text', description: 'Initial value the input mounts with' },
		onSearch: { action: 'searched', description: 'Fires (debounced) with the latest query string' },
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
type S = StoryObj<typeof SearchBar>;

export const Default: S = {};
export const FastDebounce: S = { args: { debounceMs: 50, placeholder: '50ms debounce' } };

export const DebouncedSearch: S = {
	args: { debounceMs: 100, placeholder: 'Type "acme"…' },
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByPlaceholderText(/type "acme"/i);
		await userEvent.type(input, 'acme');
		await waitFor(() => expect(args.onSearch).toHaveBeenCalledWith('acme'), { timeout: 800 });
	},
};
