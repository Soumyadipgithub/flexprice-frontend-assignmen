import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import DateRangePicker from './DateRangePicker';

/** Used for analytics filtering. Controlled via `startDate` / `endDate`. */
const meta: Meta<typeof DateRangePicker> = {
	title: 'Atoms/DateRangePicker',
	component: DateRangePicker,
	tags: ['autodocs'],
	parameters: { layout: 'padded' },
	argTypes: {
		title: { control: 'text', description: 'Optional label shown above the input' },
		startDate: { control: 'date', description: 'Selected start of range' },
		endDate: { control: 'date', description: 'Selected end of range' },
		minDate: { control: 'date', description: 'Earliest selectable date' },
		maxDate: { control: 'date', description: 'Latest selectable date' },
		onChange: { action: 'changed', description: 'Fires with `{ startDate, endDate }` when user picks a range' },
	},
};
export default meta;
type S = StoryObj<typeof DateRangePicker>;

function DefaultDemo() {
	const [range, setRange] = useState<{ startDate?: Date; endDate?: Date }>({});
	return (
		<div style={{ width: 320 }}>
			<DateRangePicker startDate={range.startDate} endDate={range.endDate} onChange={setRange} />
			<div className='mt-2 text-xs text-muted-foreground'>
				{range.startDate?.toDateString() ?? '—'} → {range.endDate?.toDateString() ?? '—'}
			</div>
		</div>
	);
}

function WithBoundsDemo() {
	const [range, setRange] = useState<{ startDate?: Date; endDate?: Date }>({});
	const today = new Date();
	const minDate = new Date(today.getFullYear(), today.getMonth() - 6, 1);
	return (
		<div style={{ width: 320 }}>
			<DateRangePicker
				startDate={range.startDate}
				endDate={range.endDate}
				onChange={setRange}
				minDate={minDate}
				maxDate={today}
				title='Analytics range'
			/>
		</div>
	);
}

export const Default: S = { render: () => <DefaultDemo /> };
export const WithBounds: S = { render: () => <WithBoundsDemo /> };
