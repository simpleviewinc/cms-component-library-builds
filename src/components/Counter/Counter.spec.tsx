/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Counter from './Counter';

expect.extend(toHaveNoViolations);

describe('Counter', () => {
	it('');
	it('should render the plus and minus buttons', () => {
		render(<Counter />);

		// get button by role and label
		const plusButton = screen.getByRole('button', {
			name: 'Plus button',
		});
		const minusButton = screen.getByRole('button', {
			name: 'Minus button',
		});

		expect(plusButton).toBeInTheDocument();
		expect(minusButton).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<Counter />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
