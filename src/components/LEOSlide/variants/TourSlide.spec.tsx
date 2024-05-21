/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from '../LEOSlide';
import * as testData from '../../../utils/test-data';

expect.extend(toHaveNoViolations);

describe('TourSlide', () => {
	it('renders tour data', () => {
		render(
			<LEOSlide
				data={testData.tour}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			testData.tour.title,
		);
		const hasRegion =
			testData.tour.region &&
			slide.textContent?.includes(testData.tour.region.title);
		const hasPrimaryCat =
			testData.tour.primary_cat?.title &&
			slide.textContent?.includes(
				testData.tour.primary_cat.title,
			);
		const hasTimeRange =
			testData.tour.time_range &&
			slide.textContent?.includes(testData.tour.time_range);

		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasPrimaryCat).toBeTruthy();
		expect(hasTimeRange).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				data={testData.tour}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
