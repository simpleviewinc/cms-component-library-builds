/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Calendar from './Calendar';

expect.extend(toHaveNoViolations);

describe('Calendar', () => {
	it('should apply the passed in dates', async () => {
		const startDate = '2024-04-01T00:00:00-07:00';
		const endDate = '2024-04-07T00:00:00-07:00';

		render(
			<Calendar
				size='sm'
				startDate={startDate}
				endDate={endDate}
			/>,
		);

		const selected = screen.getAllByRole('gridcell', {
			selected: true,
		});

		expect(selected).toHaveLength(7);
		expect(selected[0]).toHaveAttribute('data-date', '2024-04-01');
		expect(selected[selected.length - 1]).toHaveAttribute(
			'data-date',
			'2024-04-07',
		);
	});

	it('should update start/end dates when dates are clicked and apply the default time', async () => {
		const user = userEvent.setup();

		render(
			<Calendar
				size='sm'
				startDate='2024-04-01T00:00:00-07:00'
				endDate='2024-04-07T00:00:00-07:00'
			/>,
		);

		const firstDay = screen.getByRole('gridcell', {
			name: '8',
		});
		const lastDay = screen.getByRole('gridcell', {
			name: '11',
		});

		await user.click(firstDay);
		await user.click(lastDay);

		await new Promise(resolve => setTimeout(resolve, 100));

		await waitFor(() => {
			expect(
				screen.getAllByRole('gridcell', {
					selected: true,
				}),
			).toHaveLength(4);
		});

		const selected = screen.getAllByRole('gridcell', {
			selected: true,
		});

		expect(selected[0]).toHaveAttribute('data-date', '2024-04-08');
		expect(selected[selected.length - 1]).toHaveAttribute(
			'data-date',
			'2024-04-11',
		);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<Calendar size='sm' />);
		const results = await axe(container, {
			rules: {
				// False positive on role `gridcell`
				'aria-allowed-role': { enabled: false },
			},
		});

		expect(results).toHaveNoViolations();
	});
});
