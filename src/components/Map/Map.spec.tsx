import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Map from './Map';

expect.extend(toHaveNoViolations);

const errorMessage = /This is the Simpleview Map component./i;

describe('Map', () => {
	it('should render a message if no map provider was passed in', () => {
		render(<Map />);

		expect(screen.getByText(errorMessage)).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<Map />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
