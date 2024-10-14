/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import GuestCounter from './GuestCounter';

expect.extend(toHaveNoViolations);

describe('GuestCounter', () => {
	it('should render a popover on click', () => {
		render(<GuestCounter data-testid='counter' />);
		const counter = screen.getByTestId('counter');
		const button = counter.querySelector(
			'.trigger-button',
		) as HTMLButtonElement | null;
		const popover = screen.getByRole('dialog', {
			name: 'Guest counter',
		});

		expect(button).toBeInTheDocument();
		expect(popover).toBeInTheDocument();

		button?.click();

		expect(popover).toHaveClass('popover');
	});

	it('should render a button', () => {
		render(<GuestCounter data-testid='counter' />);
		const counter = screen.getByTestId('counter');
		const button = counter.querySelector('.trigger-button');

		expect(button).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<GuestCounter />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
