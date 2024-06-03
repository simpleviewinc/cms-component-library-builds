/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from '../LEOSlide';
import * as testData from '../../../utils/test-data';
import styles from './slide.module.css';

expect.extend(toHaveNoViolations);

describe('Lodging LEO Slide', () => {
	it('renders lodging data', () => {
		render(
			<LEOSlide
				data={testData.accommodation}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			testData.accommodation.title,
		);
		const hasSubcat =
			testData.accommodation.subcats?.[0]?.title &&
			slide.textContent?.includes(
				testData.accommodation.subcats?.[0]?.title,
			);
		const hasRegion =
			testData.accommodation.region &&
			slide.textContent?.includes(
				testData.accommodation.region.title,
			);
		const hasRating = !!slide.querySelector(`.${styles.rating}`);

		const hasFirstThreeAmenities =
			testData.accommodation.amenities &&
			testData.accommodation.amenities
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

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				data={{ ...testData.accommodation }}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
