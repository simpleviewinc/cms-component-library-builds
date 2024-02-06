/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import PhotoCredit from './PhotoCredit';

expect.extend(toHaveNoViolations);

describe('PhotoCredit', () => {
	it('should render the title text', () => {
		render(<PhotoCredit title='Atiba Jefferson' />);

		expect(screen.getByText('Atiba Jefferson')).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<PhotoCredit />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
