/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from '../LEOSlide';
import listingData from '../../../utils/test-data/LEO/ListingTestData';
import { createListingArgs } from '../LEOSlide.stories';

expect.extend(toHaveNoViolations);

describe('TourSlide', () => {
	it('renders tour data', () => {
		render(
			<LEOSlide
				{...createListingArgs(listingData[1])}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			listingData[1].title,
		);
		const hasRegion =
			listingData[1].region &&
			slide.textContent?.includes(listingData[1].region);
		const hasFirstSubcat =
			listingData[1].primary_category?.subcatname &&
			slide.textContent?.includes(
				listingData[1].primary_category.subcatname,
			);
		const hasTimeRange =
			listingData[1].custom?.time_range &&
			slide.textContent?.includes(
				listingData[1].custom?.time_range,
			);

		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasFirstSubcat).toBeTruthy();
		expect(hasTimeRange).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				{...createListingArgs(listingData[1])}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
