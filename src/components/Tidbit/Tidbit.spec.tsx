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
		const hasRegionTag = tidbit.textContent?.includes(
			testData.accommodation.region!.title,
		);

		expect(hasTitle).toBeTruthy();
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
		const hasCategoryTag = tidbit.textContent?.includes(
			testData.restaurant.subcats![0].title,
		);
		const hasPriceScale = !!tidbit.querySelector('.price-scale');

		expect(hasTitle).toBeTruthy();
		expect(hasCategoryTag).toBeTruthy();
		expect(hasPriceScale).toBeTruthy();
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
		const hasLocation = tidbit.textContent?.includes(
			testData.event.venue!.title,
		);
		const hasDateRange = !!tidbit.querySelector('.tidbit-meta');

		expect(hasTitle).toBeTruthy();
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
		const hasTimeRange = tidbit.textContent?.includes(
			testData.tour.time_range!,
		);

		expect(hasTitle).toBeTruthy();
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
		const hasDifficulty = tidbit.textContent
			?.toLowerCase()
			.includes('moderate');

		expect(hasTitle).toBeTruthy();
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
		const hasRegion = tidbit.textContent?.includes(
			testData.attraction.region!.title,
		);

		expect(hasTitle).toBeTruthy();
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
		const hasDescription = tidbit.textContent?.includes(
			testData.blog.teaser!,
		);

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
		const hasValidDate =
			tidbit.textContent?.includes('Feb 13, 2023') &&
			tidbit.textContent?.includes('Feb 15, 2023');

		expect(hasTitle).toBeTruthy();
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
		const hasDescription = tidbit.textContent?.includes(
			testData.mediaGallery.description!,
		);
		const hasCredits = tidbit.textContent?.includes(
			testData.mediaGallery.credit!,
		);

		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasCredits).toBeTruthy();
	});

	it('renders a sponsored tidbit', () => {
		render(
			<Tidbit
				data={{
					...testData.restaurant,
					isDTN: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-tidbit'
			/>,
		);
		const tidbit = screen.getByTestId('test-tidbit');
		const hasSponsoredText = tidbit.textContent
			?.toLowerCase()
			.includes('sponsored');

		expect(hasSponsoredText).toBeTruthy();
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
