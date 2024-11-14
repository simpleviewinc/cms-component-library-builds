import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import LEOFilters from '../LEOFilters';
import { LEOFilter } from '../types';

expect.extend(toHaveNoViolations);

const filter: LEOFilter = {
	uiControl: 'select',
	title: 'Select',
	label: 'Select',
	labelHidden: true,
	placeholder: 'Select...',
	isClearable: true,
	name: 'select',
	options: [
		{
			label: 'Option 1',
			value: '1',
		},
		{
			label: 'Option 2',
			value: '2',
		},
		{
			label: 'Option 3',
			value: '3',
		},
	],
	value: '',
};

describe('SelectControl', () => {
	it('should fire onChange', async () => {
		const user = userEvent.setup();

		const onChange = jest.fn();

		render(<LEOFilters filters={[{ ...filter, onChange }]} />);

		await waitFor(
			() => {
				expect(
					screen.getByPlaceholderText(/Select.../i),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		await user.type(screen.getByPlaceholderText(/Select.../i), '1');
		await user.click(
			screen.getByRole('option', { name: 'Option 1' }),
		);

		expect(onChange).toHaveBeenCalledWith('1');

		await user.click(
			screen.getByRole('button', { name: /Clear Selected/i }),
		);

		expect(onChange).toHaveBeenCalledWith('');
		expect(onChange).toHaveBeenCalledTimes(2);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOFilters filters={[filter]} />);

		await waitFor(
			() => {
				expect(
					screen.getByPlaceholderText(/Select.../i),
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
