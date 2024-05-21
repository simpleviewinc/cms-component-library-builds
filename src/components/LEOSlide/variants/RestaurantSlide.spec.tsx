/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from '../LEOSlide';
import * as testData from '../../../utils/test-data';
import styles from './RestaurantSlide.module.css';

expect.extend(toHaveNoViolations);

describe('Restaurant LEO Slide', () => {
	it('renders restaurant data', () => {
		render(
			<LEOSlide
				data={testData.restaurant}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			testData.restaurant.title,
		);
		const hasSubcat =
      testData.restaurant.subcats?.[0]?.title &&
      slide.textContent?.includes(
        testData.restaurant.subcats?.[0]?.title,
      );
		const hasRegion =
			testData.restaurant.region &&
			slide.textContent?.includes(
				testData.restaurant.region.title,
			);
		const hasPriceScale = slide.querySelector('.price-scale');
    const hasRating = !!slide.querySelector(`.${styles.rating}`);

    const hasFirstThreeAmenities =
      testData.restaurant.amenities &&
      testData.restaurant.amenities.slice(0, 3).every(amenity =>
        amenity.label &&
        slide.textContent?.includes(amenity.label)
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
				data={{ ...testData.attraction }}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
