import { FC } from 'react';
import { cn } from '@/lib/utils';

export interface UsageBarProps {
	/** Units consumed this period. */
	used: number;
	/** Entitled (allowed) units this period. */
	entitled: number;
	/** Unit label, e.g. "API calls", "GB", "users". */
	unit?: string;
	className?: string;
}

/**
 * `UsageBar` (a.k.a. MeterProgress) — a labelled horizontal bar showing
 * `used / entitled` consumption. Switches to a destructive colour when usage
 * exceeds the entitlement (over-quota state).
 */
const UsageBar: FC<UsageBarProps> = ({ used, entitled, unit = 'units', className }) => {
	const pct = entitled <= 0 ? 0 : Math.min(100, (used / entitled) * 100);
	const over = used > entitled;
	const near = pct >= 80 && !over;
	return (
		<div className={cn('w-full', className)}>
			<div className='mb-1 flex items-baseline justify-between text-xs'>
				<span className='font-medium text-foreground'>
					{used.toLocaleString()} / {entitled.toLocaleString()} {unit}
				</span>
				<span className={cn('font-medium', over ? 'text-rose-600' : near ? 'text-amber-600' : 'text-muted-foreground')}>
					{Math.round(pct)}%
				</span>
			</div>
			<div className='h-2 w-full overflow-hidden rounded-full bg-muted'>
				<div
					className={cn('h-full rounded-full transition-all', over ? 'bg-rose-500' : near ? 'bg-amber-500' : 'bg-emerald-500')}
					style={{ width: `${pct}%` }}
				/>
			</div>
		</div>
	);
};

export default UsageBar;
