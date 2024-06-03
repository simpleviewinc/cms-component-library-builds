/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from '../LEOSlide';
import * as testData from '../../../utils/test-data';

expect.extend(toHaveNoViolations);

describe('TrailSlide', () => {
	it('renders trail data', () => {
		render(
			<LEOSlide
				data={testData.trail}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			testData.trail.title,
		);
		const hasDifficulty =
			testData.trail.difficulty &&
			slide.textContent?.includes(
				testData.trail.difficulty.charAt(0).toUpperCase() +
					testData.trail.difficulty.slice(1).toLowerCase(),
			);
		const hasRegion =
			testData.trail.region &&
			slide.textContent?.includes(testData.trail.region.title);
		const hasCategory =
			testData.trail.category &&
			slide.textContent?.includes(testData.trail.category);
		const hasDistance =
			testData.trail.distance &&
			slide.textContent?.includes(testData.trail.distance);

		expect(hasDifficulty).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasDistance).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				data={testData.trail}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
