/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import GuestCounter from './GuestCounter';

expect.extend(toHaveNoViolations);

describe('GuestCounter', () => {
	// it('shoud trigger the update function when the button is clicked', () => {
	// 	const handleUpdate = jest.fn();
	// 	render(<GuestCounter handleUpdate={handleUpdate} />);
	// 	const button = screen.getByRole('button', {
	// 		name: 'Trigger button',
	// 	});
	// 	const updateButton = screen.getByRole('button', {
	// 		name: 'Update',
	// 	});

	// 	button.click();
	// 	updateButton.click();

	// 	expect(handleUpdate).toHaveBeenCalled();
	// });

	it('should render a popover on click', () => {
		render(<GuestCounter />);
		const button = screen.getByRole('button', {
			name: 'Trigger button',
		});
		const popover = screen.getByRole('dialog', {
			name: 'Guest counter',
		});

		expect(button).toBeInTheDocument();
		expect(popover).toBeInTheDocument();

		button.click();

		expect(popover).toHaveClass('popover');
	});

	it('should render a button', () => {
		render(<GuestCounter />);
		const button = screen.getByRole('button', {
			name: 'Trigger button',
		});

		expect(button).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<GuestCounter />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
