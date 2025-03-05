/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { listingsCategoryMapping } from '../../../utils/test-data/LEO/ListingTestData';
import { restaurantDetailTestData } from '../../../utils/test-data/LEO/detail/ListingDetailTestData';
import RestaurantDetail from './RestaurantDetail';

expect.extend(toHaveNoViolations);

describe('LEO Detail', () => {
	it('should display a region and subcat', async () => {
		render(
			<RestaurantDetail
				data={restaurantDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasRegion =
			restaurantDetailTestData.region &&
			detail.textContent?.includes(
				restaurantDetailTestData.region,
			);
		const hasSubcat =
			restaurantDetailTestData.primaryCategory?.subcatname &&
			detail.textContent?.includes(
				restaurantDetailTestData.primaryCategory.subcatname,
			);
		expect(hasRegion).toBeTruthy();
		expect(hasSubcat).toBeTruthy();
	});

	it('should display contact info', async () => {
		render(
			<RestaurantDetail
				data={restaurantDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasPriceScale = detail.querySelector('.price-wrapper');
		const hasHoursOfOperations =
			detail.querySelector('.hours-open');
		const hasAddress =
			restaurantDetailTestData.address &&
			detail.textContent?.includes(
				restaurantDetailTestData.address,
			);
		const hasPhone =
			restaurantDetailTestData.phone &&
			detail.textContent?.includes(
				restaurantDetailTestData.phone,
			);
		const hasEmail =
			restaurantDetailTestData.email &&
			detail.textContent?.includes(
				restaurantDetailTestData.email,
			);
		expect(hasPriceScale).toBeTruthy();
		expect(hasHoursOfOperations).toBeTruthy();
		expect(hasAddress).toBeTruthy();
		expect(hasPhone).toBeTruthy();
		expect(hasEmail).toBeTruthy();
	});

	it('should display trip advisor', async () => {
		render(
			<RestaurantDetail
				data={restaurantDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasTripAdvisor =
			restaurantDetailTestData.tripAdvisor?.rankText &&
			detail.textContent?.includes(
				restaurantDetailTestData.tripAdvisor?.rankText,
			);
		expect(hasTripAdvisor).toBeTruthy();
	});

	it('should display accordion', async () => {
		render(
			<RestaurantDetail
				data={restaurantDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasOverviewTab = detail.querySelector('#overview');
		const hasMapTab = detail.querySelector('#map');
		expect(hasOverviewTab).toBeInTheDocument();
		expect(hasMapTab).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<RestaurantDetail
				data={restaurantDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
