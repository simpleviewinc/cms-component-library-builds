import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import LEOFilters from '../LEOFilters';
import { LEOFilter } from '../types';

expect.extend(toHaveNoViolations);

const filter: LEOFilter = {
	uiControl: 'location',
	title: 'Location',
	distance: {
		label: 'Distance',
		labelHidden: true,
		name: 'distance',
		options: [
			{
				label: 'Any Distance',
				value: 'any',
			},
			{
				label: '5 Miles',
				value: '5',
			},
			{
				label: '10 Miles',
				value: '10',
			},
		],
	},
	address: {
		label: 'Address',
		labelHidden: true,
		name: 'address',
		placeholder: 'Address...',
	},
	value: {
		distance: 'any',
		address: '',
	},
};

describe('LocationControl', () => {
	it('should fire onChange', async () => {
		const user = userEvent.setup();

		const onChange = jest.fn();

		render(<LEOFilters filters={[{ ...filter, onChange }]} />);

		await waitFor(
			() => {
				expect(
					screen.getByPlaceholderText(/Address.../i),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		await user.type(
			screen.getByPlaceholderText(/Address.../i),
			'123 Main St',
		);

		expect(onChange).toHaveBeenCalledWith({
			distance: 'any',
			address: '123 Main St',
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOFilters filters={[filter]} />);

		await waitFor(
			() => {
				expect(
					screen.getByPlaceholderText(/Address.../i),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		const results = await axe(container, {
			rules: {
				// False positive on `role="combobox"`
				'aria-allowed-role': { enabled: false },
			},
		});

		expect(results).toHaveNoViolations();
	});
});
