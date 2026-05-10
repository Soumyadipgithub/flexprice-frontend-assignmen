import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import UsageBar from './UsageBar';

describe('<UsageBar />', () => {
	it('renders used / entitled with the unit suffix', () => {
		render(<UsageBar used={120} entitled={1000} unit='API calls' />);
		expect(screen.getByText(/120 \/ 1,000 API calls/i)).toBeInTheDocument();
	});

	it('shows percentage', () => {
		render(<UsageBar used={500} entitled={1000} />);
		expect(screen.getByText('50%')).toBeInTheDocument();
	});

	it('caps the visual bar at 100% even when over-quota', () => {
		render(<UsageBar used={2000} entitled={1000} />);
		expect(screen.getByText('100%')).toBeInTheDocument();
	});
});
