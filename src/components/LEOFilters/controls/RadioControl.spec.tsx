import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import LEOFilters from '../LEOFilters';
import { LEOFilter } from '../types';

expect.extend(toHaveNoViolations);

const filter: LEOFilter = {
	uiControl: 'radio',
	title: 'Radio',
	variant: 'lg',
	groupName: 'radio-group',
	value: [
		{
			label: 'Radio 1',
			name: 'radio-1',
			value: false,
		},
		{
			label: 'Radio 2',
			name: 'radio-2',
			value: true,
		},
		{
			label: 'Radio 3',
			name: 'radio-3',
			value: false,
		},
		{
			label: 'Radio 4',
			name: 'radio-4',
			value: false,
		},
	],
};

describe('RadioControl', () => {
	it('should fire onChange', async () => {
		const user = userEvent.setup();

		const onChange = jest.fn();

		render(<LEOFilters filters={[{ ...filter, onChange }]} />);

		await waitFor(
			() => {
				expect(
					screen.getByRole('radio', {
						name: /Radio 1/i,
					}),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		await user.click(
			screen.getByRole('radio', {
				name: /Radio 1/i,
			}),
		);

		expect(onChange).toHaveBeenCalledWith([
			{ label: 'Radio 1', name: 'radio-1', value: true },
			{ label: 'Radio 2', name: 'radio-2', value: false },
			{ label: 'Radio 3', name: 'radio-3', value: false },
			{ label: 'Radio 4', name: 'radio-4', value: false },
		]);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOFilters filters={[filter]} />);

		await waitFor(
			() => {
				expect(
					screen.getByRole('radio', {
						name: /Radio 1/i,
					}),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
