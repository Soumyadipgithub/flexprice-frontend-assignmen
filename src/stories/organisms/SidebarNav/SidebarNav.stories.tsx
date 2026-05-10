import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { LayoutDashboard, Users, Package, Receipt, BarChart3, Wallet, Settings } from 'lucide-react';
import SidebarNav, { type NavItem } from './SidebarNav';
import Chip from '@/components/atoms/Chip/Chip';

const items: NavItem[] = [
	{ id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
	{ id: 'customers', label: 'Customers', icon: <Users size={16} /> },
	{ id: 'plans', label: 'Plans', icon: <Package size={16} /> },
	{ id: 'invoices', label: 'Invoices', icon: <Receipt size={16} />, badge: <Chip variant='warning' label='3' /> },
	{ id: 'usage', label: 'Usage', icon: <BarChart3 size={16} /> },
	{ id: 'credits', label: 'Credits', icon: <Wallet size={16} /> },
	{ id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
];

const meta: Meta<typeof SidebarNav> = {
	title: 'Organisms/SidebarNav',
	component: SidebarNav,
	tags: ['autodocs'],
	parameters: { layout: 'fullscreen' },
	argTypes: {
		items: { control: 'object', description: 'Array of `NavItem`s — each with `id`, `label`, optional `icon` and `badge`' },
		activeId: { control: 'text', description: 'Currently selected item id (highlighted in the sidebar)' },
		defaultCollapsed: { control: 'boolean', description: 'Whether the sidebar mounts in collapsed (icon-only) mode' },
		onSelect: { action: 'selected', description: 'Fires with the clicked item id' },
	},
	decorators: [
		(Story) => (
			<div style={{ height: '100vh' }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type S = StoryObj<typeof SidebarNav>;

function DefaultDemo() {
	const [active, setActive] = useState('dashboard');
	return <SidebarNav items={items} activeId={active} onSelect={setActive} />;
}

function CollapsedDemo() {
	const [active, setActive] = useState('invoices');
	return <SidebarNav items={items} activeId={active} onSelect={setActive} defaultCollapsed />;
}

export const Default: S = { render: () => <DefaultDemo /> };
export const Collapsed: S = { render: () => <CollapsedDemo /> };
