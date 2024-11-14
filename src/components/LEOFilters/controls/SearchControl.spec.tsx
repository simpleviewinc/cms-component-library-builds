import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import LEOFilters from '../LEOFilters';
import { LEOFilter } from '../types';

expect.extend(toHaveNoViolations);

const filter: LEOFilter = {
	uiControl: 'search',
	title: 'Search',
	placeholder: 'Search...',
	label: 'Search',
	labelHidden: true,
	name: 'search',
	value: '',
};

describe('SearchControl', () => {
	it('should fire onChange', async () => {
		const user = userEvent.setup();

		const onChange = jest.fn();

		render(<LEOFilters filters={[{ ...filter, onChange }]} />);

		await waitFor(
			() => {
				expect(
					screen.getByLabelText(/Search.../i),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		await user.type(screen.getByLabelText(/Search.../i), 'test');

		expect(onChange).toHaveBeenCalledTimes(4);
		expect(onChange).toHaveBeenCalledWith('t');
		expect(onChange).toHaveBeenCalledWith('te');
		expect(onChange).toHaveBeenCalledWith('tes');
		expect(onChange).toHaveBeenCalledWith('test');

		await user.click(
			screen.getByRole('button', { name: /clear search input/i }),
		);

		expect(onChange).toHaveBeenCalledTimes(5);
		expect(onChange).toHaveBeenCalledWith('');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOFilters filters={[filter]} />);

		await waitFor(
			() => {
				expect(
					screen.getByLabelText(/Search.../i),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
