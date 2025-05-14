import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import LEOFilters from '../LEOFilters';
import { LEOFilter } from '../types';

expect.extend(toHaveNoViolations);

const filter: LEOFilter = {
	uiControl: 'pricescale',
	title: 'Price',
	variant: 'lg',
	value: [],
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
						name: /Price: 5 out of 5/i,
					}),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		await user.click(
			screen.getByRole('checkbox', {
				name: /Price: 5 out of 5/i,
			}),
		);

		expect(onChange).toHaveBeenCalledWith([5]);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOFilters filters={[filter]} />);

		await waitFor(
			() => {
				expect(
					screen.getByRole('checkbox', {
						name: /Price: 5 out of 5/i,
					}),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
