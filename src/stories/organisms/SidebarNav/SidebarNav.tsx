import { FC, ReactNode, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface NavItem {
	id: string;
	label: string;
	icon: ReactNode;
	badge?: ReactNode;
}

export interface SidebarNavProps {
	items: NavItem[];
	activeId: string;
	onSelect: (id: string) => void;
	/** Brand label shown at the top of the sidebar. */
	brand?: ReactNode;
	defaultCollapsed?: boolean;
	className?: string;
}

/**
 * `SidebarNav` — collapsible vertical navigation. Click the chevron to collapse
 * to icon-only mode. Active item is highlighted; consumers control selection
 * via the `activeId` + `onSelect` props (uncontrolled storybooks wrap in state).
 */
const SidebarNav: FC<SidebarNavProps> = ({ items, activeId, onSelect, brand = 'FlexPrice', defaultCollapsed = false, className }) => {
	const [collapsed, setCollapsed] = useState(defaultCollapsed);
	return (
		<aside className={cn('flex h-full flex-col border-r bg-card transition-all', collapsed ? 'w-16' : 'w-56', className)}>
			<div className='flex items-center justify-between border-b px-3 py-3'>
				{!collapsed && <span className='text-sm font-semibold tracking-tight'>{brand}</span>}
				<button
					type='button'
					onClick={() => setCollapsed((v) => !v)}
					className='inline-flex h-7 w-7 items-center justify-center rounded hover:bg-muted'
					aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
					{collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
				</button>
			</div>
			<nav className='flex-1 overflow-auto py-2'>
				{items.map((item) => {
					const active = item.id === activeId;
					return (
						<button
							key={item.id}
							type='button'
							onClick={() => onSelect(item.id)}
							className={cn(
								'flex w-full items-center gap-3 px-3 py-2 text-sm transition-colors',
								active ? 'bg-muted font-medium text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground',
								collapsed && 'justify-center px-0',
							)}
							title={collapsed ? item.label : undefined}>
							<span className='flex h-5 w-5 items-center justify-center'>{item.icon}</span>
							{!collapsed && (
								<>
									<span className='flex-1 text-left'>{item.label}</span>
									{item.badge && <span>{item.badge}</span>}
								</>
							)}
						</button>
					);
				})}
			</nav>
		</aside>
	);
};

export default SidebarNav;
