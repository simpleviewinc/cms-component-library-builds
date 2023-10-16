import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import OfferDateValid from './OfferDateValid';

expect.extend(toHaveNoViolations);

describe('OfferDateValid', () => {
	const validAllOver = 'Valid Everywhere All at Once';
	const validStarting = 'The Origin of All Validity';
	const validEnding = 'The End of All Validity';

	it('should render a start and end date', () => {
		const startDate = new Date('2023-02-01T21:00:41.525Z');
		const endDate = new Date('2023-02-01T21:00:41.525Z');

		render(
			<OfferDateValid
				startDate={startDate}
				endDate={endDate}
				validRangePrefix={validAllOver}
				validStartDatePrefix={validStarting}
				validEndDatePrefix={validEnding}
				data-testid='test-offer-date'
			/>,
		);

		const dates = screen.getByTestId('test-offer-date');
		expect(dates).toHaveTextContent(validAllOver);
	});

	it('should render only the start date', () => {
		const startDate = new Date('2023-02-01T21:00:41.525Z');

		render(
			<OfferDateValid
				startDate={startDate}
				validRangePrefix={validAllOver}
				validStartDatePrefix={validStarting}
				validEndDatePrefix={validEnding}
				data-testid='test-offer-date'
			/>,
		);

		const dates = screen.getByTestId('test-offer-date');
		expect(dates).toHaveTextContent(validStarting);
	});

	it('should render only the end date', () => {
		const endDate = new Date('2023-02-01T21:00:41.525Z');

		render(
			<OfferDateValid
				endDate={endDate}
				validRangePrefix={validAllOver}
				validStartDatePrefix={validStarting}
				validEndDatePrefix={validEnding}
				data-testid='test-offer-date'
			/>,
		);

		const dates = screen.getByTestId('test-offer-date');
		expect(dates).toHaveTextContent(validEnding);
	});

	it('should render nothing if there are no dates', () => {
		render(<OfferDateValid />);

		const dates = screen.queryAllByText('Feb 1, 2023');
		expect(dates).toHaveLength(0);
	});

	it('should not have any testable a11y violations', async () => {
		const startDate = new Date('2023-02-01T21:00:41.525Z');
		const endDate = new Date('2023-02-01T21:00:41.525Z');

		const { container } = render(
			<OfferDateValid
				startDate={startDate}
				endDate={endDate}
				validRangePrefix={validAllOver}
				validStartDatePrefix={validStarting}
				validEndDatePrefix={validEnding}
				data-testid='test-offer-date'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
