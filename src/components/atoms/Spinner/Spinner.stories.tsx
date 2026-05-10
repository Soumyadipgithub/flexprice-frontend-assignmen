import type { Meta, StoryObj } from '@storybook/react';
import Spinner from './Spinner';

/** Lightweight inline loading indicator. Colour follows `currentColor`. */
const meta: Meta<typeof Spinner> = {
	title: 'Atoms/Spinner',
	component: Spinner,
	tags: ['autodocs'],
	parameters: { layout: 'centered' },
	args: { size: 24 },
	argTypes: {
		size: { control: { type: 'range', min: 12, max: 96, step: 4 } },
	},
};
export default meta;
type S = StoryObj<typeof Spinner>;

export const Default: S = {};
export const Small: S = { args: { size: 16 } };
export const Large: S = { args: { size: 64 } };
export const Coloured: S = {
	args: { size: 40 },
	decorators: [
		(Story) => (
			<div className='text-blue'>
				<Story />
			</div>
		),
	],
};
