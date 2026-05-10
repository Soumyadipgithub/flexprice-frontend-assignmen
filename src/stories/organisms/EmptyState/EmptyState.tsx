import { FC, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/atoms/Button';

export interface EmptyStateProps {
	icon?: ReactNode;
	headline: string;
	subtext?: ReactNode;
	cta?: { label: string; onClick: () => void };
	className?: string;
}

/**
 * `EmptyState` — full-bleed empty placeholder for pages, drawers, or large card
 * regions. Pair an icon + headline + subtext + CTA. Reuses the project's atom
 * `<Button>` so the CTA stays visually consistent with the rest of the app.
 */
const EmptyState: FC<EmptyStateProps> = ({ icon, headline, subtext, cta, className }) => {
	return (
		<div className={cn('flex flex-col items-center justify-center gap-3 rounded-md border bg-card p-12 text-center', className)}>
			{icon && <div className='flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground'>{icon}</div>}
			<div className='text-base font-medium'>{headline}</div>
			{subtext && <div className='max-w-sm text-sm text-muted-foreground'>{subtext}</div>}
			{cta && (
				<div className='mt-2'>
					<Button onClick={cta.onClick}>{cta.label}</Button>
				</div>
			)}
		</div>
	);
};

export default EmptyState;
