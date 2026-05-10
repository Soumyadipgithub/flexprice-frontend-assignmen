import type { Meta, StoryObj } from '@storybook/react';
import { fn, expect, userEvent, within } from '@storybook/test';
import { Plus, Trash2 } from 'lucide-react';
import Button from './Button';

/**
 * `Button` is the primary interactive element across the FlexPrice app.
 * It supports semantic variants, three sizes, icon slots, and a loading state.
 */
const meta = {
	title: 'Atoms/Button',
	component: Button,
	tags: ['autodocs'],
	parameters: { layout: 'centered' },
	args: { onClick: fn(), children: 'Save changes' },
	argTypes: {
		variant: { control: 'select', options: ['default', 'black', 'destructive', 'outline', 'secondary', 'ghost', 'link'] },
		size: { control: 'select', options: ['default', 'sm', 'lg', 'xs', 'icon'] },
		isLoading: { control: 'boolean' },
		disabled: { control: 'boolean' },
	},
} satisfies Meta<typeof Button>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = {};
export const Primary: S = { args: { variant: 'default' } };
export const Destructive: S = { args: { variant: 'destructive', children: 'Delete plan', prefixIcon: <Trash2 size={14} /> } };
export const Outline: S = { args: { variant: 'outline' } };
export const Ghost: S = { args: { variant: 'ghost' } };
export const Secondary: S = { args: { variant: 'secondary' } };
export const Loading: S = { args: { isLoading: true } };
export const Disabled: S = { args: { disabled: true } };
export const Small: S = { args: { size: 'sm' } };
export const Large: S = { args: { size: 'lg' } };
export const WithPrefixIcon: S = { args: { prefixIcon: <Plus size={14} />, children: 'Add customer' } };

export const ClickInteraction: S = {
	args: { children: 'Click me' },
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);
		const button = canvas.getByRole('button', { name: /click me/i });
		await userEvent.click(button);
		await expect(args.onClick).toHaveBeenCalledTimes(1);
	},
};
