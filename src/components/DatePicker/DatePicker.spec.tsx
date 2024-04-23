/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import DatePicker from './DatePicker';

expect.extend(toHaveNoViolations);

describe('DatePicker', () => {
	it('should apply the passed in dates', async () => {
		const startDate = '2024-04-01T00:00:00-07:00';
		const endDate = '2024-04-07T00:00:00-07:00';

		render(
			<DatePicker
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

		const startInput = screen.getByLabelText(
			'Date or Range Start Date',
		);
		const endInput = screen.getByLabelText('Range End Date');

		expect(startInput).toHaveValue('2024-04-01');
		expect(endInput).toHaveValue('2024-04-07');
	});

	it('should sync the calendar to the text inputs', async () => {
		const user = userEvent.setup();

		const startDate = '2024-04-01T00:00:00-07:00';
		const endDate = '2024-04-07T00:00:00-07:00';

		render(
			<DatePicker
				size='sm'
				startDate={startDate}
				endDate={endDate}
			/>,
		);

		const startInput = screen.getByLabelText(
			'Date or Range Start Date',
		);
		const endInput = screen.getByLabelText('Range End Date');

		await user.clear(startInput);
		await user.type(startInput, '2024-04-15');

		await user.clear(endInput);
		await user.type(endInput, '2024-04-21');

		expect(startInput).toHaveValue('2024-04-15');
		expect(endInput).toHaveValue('2024-04-21');

		const selected = screen.getAllByRole('gridcell', {
			selected: true,
		});

		expect(selected).toHaveLength(7);
		expect(selected[0]).toHaveAttribute('data-date', '2024-04-15');
		expect(selected[selected.length - 1]).toHaveAttribute(
			'data-date',
			'2024-04-21',
		);
	});

	it('should sync the text inputs to the calendar', async () => {
		const user = userEvent.setup();

		const startDate = '2024-04-01T00:00:00-07:00';
		const endDate = '2024-04-07T00:00:00-07:00';

		render(
			<DatePicker
				size='sm'
				startDate={startDate}
				endDate={endDate}
			/>,
		);

		const dateButtons = screen.getAllByRole('gridcell');

		const startTarget = dateButtons.find(
			(el) => el.getAttribute('data-date') === '2024-04-15',
		);
		const endTarget = dateButtons.find(
			(el) => el.getAttribute('data-date') === '2024-04-21',
		);

		await user.click(startTarget as HTMLElement);
		await user.click(endTarget as HTMLElement);

		const startInput = screen.getByLabelText(
			'Date or Range Start Date',
		);
		const endInput = screen.getByLabelText('Range End Date');

		expect(startInput).toHaveValue('2024-04-15');
		expect(endInput).toHaveValue('2024-04-21');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<DatePicker />);
		const results = await axe(container, {
			rules: {
				// False positive on role `gridcell`
				'aria-allowed-role': { enabled: false },
			},
		});

		expect(results).toHaveNoViolations();
	});
});
