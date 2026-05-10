import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import InvoiceStatusBadge from './InvoiceStatusBadge';

describe('<InvoiceStatusBadge />', () => {
	it('renders the title-cased status label', () => {
		render(<InvoiceStatusBadge status='paid' />);
		expect(screen.getByText('Paid')).toBeInTheDocument();
	});

	it('renders for an unknown status without crashing', () => {
		render(<InvoiceStatusBadge status='something-unexpected' />);
		expect(screen.getByText(/something-unexpected/i)).toBeInTheDocument();
	});

	it('applies success colours for "paid"', () => {
		const { container } = render(<InvoiceStatusBadge status='paid' />);
		const chip = container.querySelector('span[role="button"]') as HTMLSpanElement;
		expect(chip).toBeTruthy();
		expect(chip.style.backgroundColor).toBeTruthy();
	});
});
