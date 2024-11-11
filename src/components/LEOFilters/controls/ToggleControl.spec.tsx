import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import LEOFilters from '../LEOFilters';
import { LEOFilter } from '../types';

expect.extend(toHaveNoViolations);

const filter: LEOFilter = {
	uiControl: 'toggle',
	title: 'Toggle',
	label: 'Toggle',
	name: 'toggle',
	value: false,
};

describe('ToggleControl', () => {
	it('should fire onChange', async () => {
		const user = userEvent.setup();

		const onChange = jest.fn();

		render(<LEOFilters filters={[{ ...filter, onChange }]} />);

		await waitFor(
			() => {
				expect(
					screen.getByLabelText(/Toggle/i),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		await user.type(screen.getByLabelText(/Toggle/i), 'test');

		expect(onChange).toHaveBeenCalledWith(true);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOFilters filters={[filter]} />);

		await waitFor(
			() => {
				expect(
					screen.getByLabelText(/Toggle/i),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
