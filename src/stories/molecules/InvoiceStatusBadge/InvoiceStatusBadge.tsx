import { FC } from 'react';
import { CheckCircle2, Circle, AlertTriangle, XCircle, Clock } from 'lucide-react';
import Chip from '@/components/atoms/Chip/Chip';
import { statusToVariant, statusToLabel } from '@/lib/status';

export type InvoiceStatus = 'paid' | 'draft' | 'void' | 'overdue' | 'pending';

const ICONS: Record<InvoiceStatus, JSX.Element> = {
	paid: <CheckCircle2 size={12} />,
	draft: <Circle size={12} />,
	void: <XCircle size={12} />,
	overdue: <AlertTriangle size={12} />,
	pending: <Clock size={12} />,
};

interface Props {
	status: InvoiceStatus | string;
}

/**
 * `InvoiceStatusBadge` — thin wrapper over `<Chip>` that maps an invoice status
 * string to the correct colour scheme (via `statusToVariant`) and an inline icon.
 *
 * Demonstrates the **single source of truth** pattern: every status pill in the
 * app routes through `statusToVariant`, so any future status only needs to be
 * added in one place.
 */
const InvoiceStatusBadge: FC<Props> = ({ status }) => {
	const variant = statusToVariant(status);
	const icon = ICONS[status as InvoiceStatus];
	return <Chip variant={variant} label={statusToLabel(status)} icon={icon} />;
};

export default InvoiceStatusBadge;
