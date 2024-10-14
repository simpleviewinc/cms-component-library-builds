/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from '../LEOSlide';
import listingData, {
	listingsCategoryMapping,
} from '../../../utils/test-data/LEO/ListingTestData';
import { GenerateSourcesProps } from '../../../hooks';
import styles from './slide.module.css';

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

describe('Lodging LEO Slide', () => {
	it('renders lodging data', () => {
		render(
			<LEOSlide
				data={listingData[3]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			listingData[3].title,
		);
		const hasSubcat =
			listingData[3].primary_category?.subcatname &&
			slide.textContent?.includes(
				listingData[3].primary_category.subcatname,
			);
		const hasRegion =
			listingData[3].region &&
			slide.textContent?.includes(listingData[3].region);
		const hasRating = !!slide.querySelector(`.${styles.rating}`);

		const hasFirstThreeAmenities =
			listingData[3].amenities &&
			listingData[3].amenities
				.slice(0, 3)
				.every(
					(amenity) =>
						amenity.label &&
						slide.textContent?.includes(amenity.label),
				);

		expect(hasTitle).toBeTruthy();
		expect(hasSubcat).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasRating).toBeTruthy();
		expect(hasFirstThreeAmenities).toBeTruthy();
	});

	it('renders Book Direct data', () => {
		render(
			<LEOSlide
				data={listingData[4]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				numberOfDeals={4}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasBookingData =
			listingData[4].booking_full?.suppliers?.[0]?.redirect_url &&
			slide
				.querySelector(`.${styles['booking-sticker-link']}`)
				?.getAttribute('href') ===
				listingData[4].booking_full.suppliers?.[0]
					?.redirect_url;

		expect(hasBookingData).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				data={{ ...listingData[3] }}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
