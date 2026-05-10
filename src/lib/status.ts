export type ChipVariant = 'default' | 'success' | 'warning' | 'failed' | 'info';

export type EntityStatus = 'active' | 'archived' | 'paid' | 'draft' | 'void' | 'overdue' | 'failed' | 'pending' | 'cancelled';

export const statusToVariant = (status: string): ChipVariant => {
	switch (status?.toLowerCase()) {
		case 'active':
		case 'paid':
			return 'success';
		case 'overdue':
		case 'failed':
		case 'cancelled':
			return 'failed';
		case 'pending':
		case 'draft':
			return 'warning';
		case 'archived':
		case 'void':
			return 'default';
		default:
			return 'info';
	}
};

export const statusToLabel = (status: string): string => {
	if (!status) return 'Unknown';
	return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
};
