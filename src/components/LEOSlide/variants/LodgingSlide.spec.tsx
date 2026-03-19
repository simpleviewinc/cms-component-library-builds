/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from '../LEOSlide';
import listingData from '../../../utils/test-data/LEO/ListingTestData';
import styles from './slide.module.css';
import { createListingArgs } from '../LEOSlide.stories';

expect.extend(toHaveNoViolations);

describe('Lodging LEO Slide', () => {
	it('renders lodging data', () => {
		render(
			<LEOSlide
				{...createListingArgs(listingData[3])}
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
				{...createListingArgs(listingData[4])}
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
				{...createListingArgs(listingData[3])}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
