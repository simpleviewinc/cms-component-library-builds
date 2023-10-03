import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DateRange from './DateRange';

expect.extend(toHaveNoViolations);

describe('DateRange', () => {
	it('should render the start date and end date', () => {
		const startDate = new Date('2023-02-01T21:00:41.525Z');
		const endDate = new Date('2023-02-01T21:00:41.525Z');

		render(
			<DateRange
				startDate={startDate}
				endDate={endDate}
			/>,
		);

		const dates = screen.getAllByText('Feb 1, 2023');
		expect(dates).toHaveLength(2);
	});

	it('should render the start date only', () => {
		const startDate = new Date('2023-02-01T21:00:41.525Z');

		render(<DateRange startDate={startDate} />);

		const date = screen.getByText('Feb 1, 2023');
		expect(date).toBeInTheDocument();
	});

	it('should render the end date only', () => {
		const endDate = new Date('2023-02-01T21:00:41.525Z');

		render(<DateRange endDate={endDate} />);

		const date = screen.getByText('Feb 1, 2023');
		expect(date).toBeInTheDocument();
	});

	it('should not render anything with no dates', () => {
		render(<DateRange />);

		const dates = screen.queryAllByText('Feb 1, 2023');
		expect(dates).toHaveLength(0);
	});

	it('should render the start date and end date with a custom format', () => {
		const startDate = new Date('2023-02-01T21:00:41.525Z');
		const endDate = new Date('2023-02-01T21:00:41.525Z');
		const format = 'MMMM dd, yyyy';

		render(
			<DateRange
				startDate={startDate}
				endDate={endDate}
				format={format}
			/>,
		);

		const dates = screen.getAllByText('February 01, 2023');
		expect(dates).toHaveLength(2);
	});

	it('should render the start date and end date with a custom separator', () => {
		const startDate = new Date('2023-02-01T21:00:41.525Z');
		const endDate = new Date('2023-02-01T21:00:41.525Z');
		const separator = 'to';

		render(
			<DateRange
				startDate={startDate}
				endDate={endDate}
				separator={separator}
			/>,
		);

		const date = screen.getByText(separator);
		expect(date).toBeInTheDocument();
	});

	it('should render the start date and end date with a custom prefix', () => {
		const startDate = new Date('2023-02-01T21:00:41.525Z');
		const endDate = new Date('2023-02-01T21:00:41.525Z');
		const startDatePrefix = 'Starts';
		const endDatePrefix = 'Ends';

		render(
			<div>
				<DateRange
					startDate={startDate}
					startDatePrefix={startDatePrefix}
				/>
				<DateRange
					endDate={endDate}
					endDatePrefix={endDatePrefix}
				/>
			</div>,
		);

		const startPrefix = screen.getByText(startDatePrefix);
		const endPrefix = screen.getByText(endDatePrefix);
		expect(startPrefix).toBeInTheDocument();
		expect(endPrefix).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const startDate = new Date('2023-02-01T21:00:41.525Z');
		const endDate = new Date('2023-02-01T21:00:41.525Z');

		const { container } = render(
			<DateRange
				startDate={startDate}
				endDate={endDate}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
