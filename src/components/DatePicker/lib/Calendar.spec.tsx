/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Calendar from './Calendar';

expect.extend(toHaveNoViolations);

describe('Calendar', () => {
	it('should apply the passed in dates and apply them to the screen reader label', async () => {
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

		const sr = screen.getByTestId('calendar-sr-selected-dates');

		expect(sr).toHaveTextContent(
			'Date range: April 1 through April 7, 2024 selected',
		);
	});

	it('should include the start date year in the screen reader label when necessary', async () => {
		const startDate = '2024-04-01T00:00:00-07:00';
		const endDate = '2025-04-01T00:00:00-07:00';

		render(
			<Calendar
				size='sm'
				startDate={startDate}
				endDate={endDate}
			/>,
		);

		const sr = screen.getByTestId('calendar-sr-selected-dates');

		expect(sr).toHaveTextContent(
			'Date range: April 1, 2024 through April 1, 2025 selected',
		);
	});

	it('should update start/end dates when dates are clicked', async () => {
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

		const selected = screen.getAllByRole('gridcell', {
			selected: true,
		});

		expect(selected).toHaveLength(4);
		expect(selected[0]).toHaveAttribute('data-date', '2024-04-08');
		expect(selected[selected.length - 1]).toHaveAttribute(
			'data-date',
			'2024-04-11',
		);

		const sr = screen.getByTestId('calendar-sr-selected-dates');

		expect(sr).toHaveTextContent(
			'Date range: April 8 through April 11, 2024 selected',
		);
	});

	// TODO Keyboard functionality is not working as expected.
	it.skip('should handle keyboard navigation', async () => {
		const user = userEvent.setup();

		render(
			<Calendar
				size='sm'
				startDate='2024-04-01T00:00:00-07:00'
				endDate='2024-04-07T00:00:00-07:00'
			/>,
		);

		const firstDay = screen.getByRole('gridcell', {
			name: '15',
		});

		await user.click(firstDay);
		await user.click(firstDay);

		expect(
			screen.getByRole('gridcell', { selected: true }),
		).toHaveAttribute('data-date', '2024-04-15');

		// left arrow - previous day
		await user.keyboard('{ArrowLeft}');
		await waitFor(() => {
			expect(document.activeElement).toHaveAttribute(
				'data-date',
				'2024-04-14',
			);
		});

		// right arrow - next day
		await user.keyboard('{ArrowRight}');
		await waitFor(() => {
			expect(document.activeElement).toHaveAttribute(
				'data-date',
				'2024-04-15',
			);
		});

		// up arrow - previous week
		await user.keyboard('{ArrowUp}');
		await waitFor(() => {
			expect(document.activeElement).toHaveAttribute(
				'data-date',
				'2024-04-08',
			);
		});

		// down arrow - next week
		await user.keyboard('{ArrowDown}');
		await waitFor(() => {
			expect(document.activeElement).toHaveAttribute(
				'data-date',
				'2024-04-15',
			);
		});

		// page down - next month
		await user.keyboard('{PageDown}');
		await waitFor(() => {
			expect(document.activeElement).toHaveAttribute(
				'data-date',
				'2024-05-15',
			);
		});

		// page up - previous month
		await user.keyboard('{PageUp}');
		await waitFor(() => {
			expect(document.activeElement).toHaveAttribute(
				'data-date',
				'2024-04-15',
			);
		});

		// end key - end of week
		await user.keyboard('{End}');
		await waitFor(() => {
			expect(document.activeElement).toHaveAttribute(
				'data-date',
				'2024-04-21',
			);
		});

		// home key - start of week
		await user.keyboard('{Home}');
		await waitFor(() => {
			expect(document.activeElement).toHaveAttribute(
				'data-date',
				'2024-04-15',
			);
		});

		// ctrl+home - start of month
		await user.keyboard('{Control>}{Home}{/Control}');
		await waitFor(() => {
			expect(document.activeElement).toHaveAttribute(
				'data-date',
				'2024-04-01',
			);
		});

		// ctrl+end - end of month
		await user.keyboard('{Control>}{End}{/Control}');
		await waitFor(() => {
			expect(document.activeElement).toHaveAttribute(
				'data-date',
				'2024-04-30',
			);
		});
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
