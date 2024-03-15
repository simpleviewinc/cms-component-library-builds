/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Tidbit from './Tidbit';
import * as testData from '../../utils/test-data';

expect.extend(toHaveNoViolations);

describe('Tidbit', () => {
	it('renders hotel data', () => {
		render(
			<Tidbit
				data={{
					...testData.accommodation,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-tidbit'
			/>,
		);
		const tidbit = screen.getByTestId('test-tidbit');
		const hasTitle = tidbit.textContent?.includes(
			testData.accommodation.title,
		);
		const hasDescription =
			testData.accommodation.description &&
			tidbit.textContent?.includes(
				testData.accommodation.description,
			);
		const hasRegionTag =
			testData.accommodation.subcats &&
			tidbit.textContent?.includes(
				testData.accommodation.subcats[0].title,
			);

		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasRegionTag).toBeTruthy();
	});

	it('renders restaurant data', () => {
		render(
			<Tidbit
				data={{
					...testData.restaurant,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-tidbit'
			/>,
		);
		const tidbit = screen.getByTestId('test-tidbit');
		const hasTitle = tidbit.textContent?.includes(
			testData.restaurant.title,
		);
		const hasDescription =
			testData.restaurant.description &&
			tidbit.textContent?.includes(
				testData.restaurant.description,
			);
		const hasCategoryTag =
			testData.restaurant.subcats &&
			tidbit.textContent?.includes(
				testData.restaurant.subcats[0].title,
			);
		const hasRating = !!tidbit.querySelector('.rating');

		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasCategoryTag).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders event data', () => {
		render(
			<Tidbit
				data={{
					...testData.event,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-tidbit'
			/>,
		);
		const tidbit = screen.getByTestId('test-tidbit');
		const hasTitle = tidbit.textContent?.includes(
			testData.event.title,
		);
		const hasDescription =
			testData.event.description &&
			tidbit.textContent?.includes(testData.event.description);
		const hasLocation =
			testData.event.venue &&
			tidbit.textContent?.includes(testData.event.venue.title);
		const hasDateRange = !!tidbit.querySelector('.tidbit-meta');

		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasLocation).toBeTruthy();
		expect(hasDateRange).toBeTruthy();
	});

	it('renders tour data', () => {
		render(
			<Tidbit
				data={{
					...testData.tour,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-tidbit'
			/>,
		);
		const tidbit = screen.getByTestId('test-tidbit');
		const hasTitle = tidbit.textContent?.includes(
			testData.tour.title,
		);
		const hasDescription =
			testData.tour.description &&
			tidbit.textContent?.includes(testData.tour.description);
		const hasTimeRange =
			testData.tour.time_range &&
			tidbit.textContent?.includes(testData.tour.time_range);

		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasTimeRange).toBeTruthy();
	});

	it('renders trail data', () => {
		render(
			<Tidbit
				data={testData.trail}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-tidbit'
			/>,
		);
		const tidbit = screen.getByTestId('test-tidbit');
		const hasTitle = tidbit.textContent?.includes(
			testData.trail.title,
		);
		const hasDescription =
			testData.trail.description &&
			tidbit.textContent?.includes(testData.trail.description);
		const hasDifficulty = tidbit.textContent
			?.toLowerCase()
			.includes('moderate');

		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasDifficulty).toBeTruthy();
	});

	it('renders attraction data', () => {
		render(
			<Tidbit
				data={testData.attraction}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-tidbit'
			/>,
		);
		const tidbit = screen.getByTestId('test-tidbit');
		const hasTitle = tidbit.textContent?.includes(
			testData.attraction.title,
		);
		const hasDescription =
			testData.attraction.description &&
			tidbit.textContent?.includes(
				testData.attraction.description,
			);
		const hasRegion =
			testData.attraction.region &&
			tidbit.textContent?.includes(
				testData.attraction.region.title,
			);

		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasRegion).toBeTruthy();
	});

	it('renders blog data', () => {
		render(
			<Tidbit
				data={testData.blog}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-tidbit'
			/>,
		);
		const tidbit = screen.getByTestId('test-tidbit');
		const hasTitle = tidbit.textContent?.includes(
			testData.blog.title,
		);
		const hasCategory = testData.blog.cats
			?.splice(0, 1)
			.every((cat) => {
				return tidbit.textContent?.includes(cat.title);
			});
		const hasDescription =
			testData.blog.teaser &&
			tidbit.textContent?.includes(testData.blog.teaser);

		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasDescription).toBeTruthy();
	});

	it('renders offer data', () => {
		render(
			<Tidbit
				data={{
					...testData.offer,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-tidbit'
			/>,
		);
		const tidbit = screen.getByTestId('test-tidbit');
		const hasTitle = tidbit.textContent?.includes(
			testData.offer.title,
		);
		const hasDescription =
			testData.offer.description &&
			tidbit.textContent?.includes(testData.offer.description);
		const hasValidDate =
			tidbit.textContent?.includes('Feb 13, 2023') &&
			tidbit.textContent?.includes('Feb 15, 2023');

		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasValidDate).toBeTruthy();
	});

	it('renders media gallery data', () => {
		render(
			<Tidbit
				data={testData.mediaGallery}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-tidbit'
			/>,
		);
		const tidbit = screen.getByTestId('test-tidbit');
		const hasTitle = tidbit.textContent?.includes(
			testData.mediaGallery.title,
		);
		const hasDescription =
			testData.mediaGallery.description &&
			tidbit.textContent?.includes(
				testData.mediaGallery.description,
			);

		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Tidbit
				data={{
					...testData.restaurant,
					isDTN: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
