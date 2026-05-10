import { FC, ReactNode } from 'react';
import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Trend = 'up' | 'down' | 'flat';

export interface MetricCardProps {
	/** Caption shown above the value, e.g. "MRR". */
	label: string;
	/** Primary metric value. Pass a pre-formatted string (currency, %, count). */
	value: ReactNode;
	/** Optional change indicator, e.g. "+12.4%". */
	delta?: string;
	/** Direction of change. Drives the colour and arrow icon. */
	trend?: Trend;
	/** Sub-caption, e.g. "vs. last 30d". */
	caption?: string;
	className?: string;
}

const trendStyles: Record<Trend, { color: string; Icon: typeof ArrowUp }> = {
	up: { color: 'text-emerald-600', Icon: ArrowUp },
	down: { color: 'text-rose-600', Icon: ArrowDown },
	flat: { color: 'text-muted-foreground', Icon: Minus },
};

/**
 * `MetricCard` renders a labelled KPI tile (used on the Dashboard). Pass `delta`
 * + `trend` to show a change indicator with a colour-coded arrow.
 */
const MetricCard: FC<MetricCardProps> = ({ label, value, delta, trend = 'flat', caption, className }) => {
	const { color, Icon } = trendStyles[trend];
	return (
		<div className={cn('rounded-md border bg-card p-4 shadow-sm w-[240px]', className)}>
			<div className='text-xs font-medium text-muted-foreground'>{label}</div>
			<div className='mt-1 text-2xl font-semibold tracking-tight'>{value}</div>
			{(delta || caption) && (
				<div className='mt-2 flex items-center gap-1.5 text-xs'>
					{delta && (
						<span className={cn('inline-flex items-center gap-0.5 font-medium', color)}>
							<Icon size={12} />
							{delta}
						</span>
					)}
					{caption && <span className='text-muted-foreground'>{caption}</span>}
				</div>
			)}
		</div>
	);
};

export default MetricCard;
