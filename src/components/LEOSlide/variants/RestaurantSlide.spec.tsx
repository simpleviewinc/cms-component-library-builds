/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from '../LEOSlide';
import listingData from '../../../utils/test-data/LEO/ListingTestData';
import styles from './RestaurantSlide.module.css';
import { createListingArgs } from '../LEOSlide.stories';

expect.extend(toHaveNoViolations);

describe('Restaurant LEO Slide', () => {
	it('renders restaurant data', () => {
		render(
			<LEOSlide
				{...createListingArgs(listingData[2])}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			listingData[2].title,
		);
		const hasSubcat =
			listingData[2].primary_category?.subcatname &&
			slide.textContent?.includes(
				listingData[2].primary_category.subcatname,
			);
		const hasRegion =
			listingData[2].region &&
			slide.textContent?.includes(listingData[2].region);
		const hasPriceScale = slide.querySelector('.price-scale');
		const hasRating = !!slide.querySelector(`.${styles.rating}`);

		const hasFirstThreeAmenities =
			listingData[2].amenities &&
			listingData[2].amenities
				.slice(0, 3)
				.every(
					(amenity) =>
						amenity.label &&
						slide.textContent?.includes(amenity.label),
				);

		expect(hasFirstThreeAmenities).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasSubcat).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasPriceScale).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				{...createListingArgs(listingData[2])}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
