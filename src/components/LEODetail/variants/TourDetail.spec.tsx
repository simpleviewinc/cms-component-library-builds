/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { tourDetailTestData } from '../../../utils/test-data/LEO/detail/ListingDetailTestData';
import TourDetail from './TourDetail';
import { createListingArgs } from '../LEODetail.stories';

expect.extend(toHaveNoViolations);

describe('LEO Detail', () => {
	it('should display a region and subcat', async () => {
		render(
			<TourDetail
				{...createListingArgs(tourDetailTestData)}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasRegion =
			tourDetailTestData.region &&
			detail.textContent?.includes(tourDetailTestData.region);
		const hasSubcat =
			tourDetailTestData.primaryCategory?.subcatname &&
			detail.textContent?.includes(
				tourDetailTestData.primaryCategory.subcatname,
			);
		expect(hasRegion).toBeTruthy();
		expect(hasSubcat).toBeTruthy();
	});

	it('should display contact info', async () => {
		render(
			<TourDetail
				{...createListingArgs(tourDetailTestData)}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasDuration = detail.querySelector('.duration');
		const hasAddress =
			tourDetailTestData.address &&
			detail.textContent?.includes(tourDetailTestData.address);
		expect(hasDuration).toBeTruthy();
		expect(hasAddress).toBeTruthy();
	});

	it('should display trip advisor', async () => {
		render(
			<TourDetail
				{...createListingArgs(tourDetailTestData)}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasTripAdvisor =
			tourDetailTestData.tripAdvisor?.rankText &&
			detail.textContent?.includes(
				tourDetailTestData.tripAdvisor?.rankText,
			);
		expect(hasTripAdvisor).toBeTruthy();
	});

	it('should display accordion', async () => {
		render(
			<TourDetail
				{...createListingArgs(tourDetailTestData)}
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
			<TourDetail {...createListingArgs(tourDetailTestData)} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
