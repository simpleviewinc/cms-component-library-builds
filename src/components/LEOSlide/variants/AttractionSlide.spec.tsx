/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from '../LEOSlide';
import listingData from '../../../utils/test-data/LEO/ListingTestData';
import styles from './slide.module.css';
import { createListingArgs } from '../LEOSlide.stories';

expect.extend(toHaveNoViolations);

describe('Attraction LEO Slide', () => {
	it('renders attraction data', () => {
		render(
			<LEOSlide
				{...createListingArgs(listingData[0])}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			listingData[0].title,
		);
		const hasRegion =
			listingData[0].region &&
			slide.textContent?.includes(listingData[0].region);
		const category =
			listingData[0].primary_category ||
			listingData[0].categories?.[0] ||
			null;
		const hasCategory =
			category?.subcatname &&
			slide.textContent?.includes(category.subcatname);
		const hasRating = !!slide.querySelector(`.${styles.rating}`);

		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				{...createListingArgs(listingData[0])}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
