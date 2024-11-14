import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import LEOFilters from '../LEOFilters';
import { LEOFilter } from '../types';

expect.extend(toHaveNoViolations);

const filter: LEOFilter = {
	uiControl: 'checkbox',
	title: 'Checkbox',
	variant: 'lg',
	value: [
		{
			label: 'Checkbox 1',
			name: 'checkbox-1',
			value: false,
		},
		{
			label: 'Checkbox 2',
			name: 'checkbox-2',
			value: false,
		},
		{
			label: 'Checkbox 3',
			name: 'checkbox-3',
			value: false,
		},
		{
			label: 'Checkbox 4',
			name: 'checkbox-4',
			value: false,
		},
	],
};

describe('CheckboxControl', () => {
	it('should fire onChange', async () => {
		const user = userEvent.setup();

		const onChange = jest.fn();

		render(<LEOFilters filters={[{ ...filter, onChange }]} />);

		await waitFor(
			() => {
				expect(
					screen.getByRole('checkbox', {
						name: /Checkbox 1/i,
					}),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		await user.click(
			screen.getByRole('checkbox', {
				name: /Checkbox 1/i,
			}),
		);

		expect(onChange).toHaveBeenCalledWith([
			{ label: 'Checkbox 1', name: 'checkbox-1', value: true },
			{ label: 'Checkbox 2', name: 'checkbox-2', value: false },
			{ label: 'Checkbox 3', name: 'checkbox-3', value: false },
			{ label: 'Checkbox 4', name: 'checkbox-4', value: false },
		]);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOFilters filters={[filter]} />);

		await waitFor(
			() => {
				expect(
					screen.getByRole('checkbox', {
						name: /Checkbox 1/i,
					}),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
