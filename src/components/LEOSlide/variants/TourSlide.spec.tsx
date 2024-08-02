/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from '../LEOSlide';
import listingData, {
	listingsCategoryMapping,
} from '../../../utils/test-data/LEO/ListingTestData';
import { GenerateSourcesProps } from '../../../hooks';

expect.extend(toHaveNoViolations);

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 768,
		aspect: 332 / 230,
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 2160,
			aspect: 332 / 230,
		},
		{
			minScreenWidth: '768px',
			width: 1024,
			aspect: 332 / 230,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

describe('TourSlide', () => {
	it('renders tour data', () => {
		render(
			<LEOSlide
				data={listingData[1]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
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
				data={listingData[1]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
