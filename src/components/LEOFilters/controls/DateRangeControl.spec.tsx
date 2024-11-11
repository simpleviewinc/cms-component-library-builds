import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import LEOFilters from '../LEOFilters';
import { LEOFilter } from '../types';

expect.extend(toHaveNoViolations);

const filter: LEOFilter = {
	uiControl: 'daterange',
	title: 'Date Range',
	value: {
		startDate: '2024-01-04T00:00:00-07:00',
		endDate: '2024-01-10T00:00:00-07:00',
	},
};

describe('DateRangeControl', () => {
	it('should fire onChange', async () => {
		const user = userEvent.setup();

		const onChange = jest.fn();

		render(<LEOFilters filters={[{ ...filter, onChange }]} />);

		await waitFor(
			() => {
				expect(screen.getAllByRole('gridcell')).toBeTruthy();
			},
			{ timeout: 10000 },
		);

		const dateButtons = screen.getAllByRole('gridcell');
		const clickTarget = dateButtons.find(
			(el) => el.getAttribute('data-date') === '2024-01-01',
		);

		await user.click(clickTarget as HTMLElement);

		expect(onChange).toHaveBeenCalledWith({
			startDate: '2024-01-01T00:00:00-07:00',
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOFilters filters={[filter]} />);

		await waitFor(
			() => {
				expect(screen.getAllByRole('gridcell')).toBeTruthy();
			},
			{ timeout: 10000 },
		);

		const results = await axe(container, {
			rules: {
				// False positive on role `gridcell`
				'aria-allowed-role': { enabled: false },
			},
		});

		expect(results).toHaveNoViolations();
	});
});
