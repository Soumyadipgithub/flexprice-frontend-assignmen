import type { Meta, StoryObj } from '@storybook/react';
import Tooltip from './Tooltip';
import Button from '../Button/Button';

/** Wraps Radix Tooltip — pass `content`, `side`, `delayDuration`. */
const meta: Meta<typeof Tooltip> = {
	title: 'Atoms/Tooltip',
	component: Tooltip,
	tags: ['autodocs'],
	parameters: { layout: 'centered' },
	args: {
		content: 'Helpful hint',
		side: 'top',
		children: <Button>Hover me</Button>,
	},
	argTypes: {
		side: { control: 'select', options: ['top', 'right', 'bottom', 'left'] },
		align: { control: 'select', options: ['start', 'center', 'end'] },
		delayDuration: { control: 'number' },
	},
};
export default meta;
type S = StoryObj<typeof Tooltip>;

export const Default: S = {};
export const Right: S = { args: { side: 'right' } };
export const NoDelay: S = { args: { delayDuration: 0 } };
export const RichContent: S = {
	args: {
		content: (
			<div style={{ maxWidth: 220 }}>
				<div style={{ fontWeight: 600 }}>Stale time</div>
				<div className='text-xs'>How long data is considered fresh before refetching.</div>
			</div>
		),
	},
};
