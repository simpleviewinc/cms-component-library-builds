/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { listingsCategoryMapping } from '../../../utils/test-data/LEO/ListingTestData';
import { attractionDetailTestData } from '../../../utils/test-data/LEO/detail/ListingDetailTestData';
import AttractionDetail from './AttractionDetail';

expect.extend(toHaveNoViolations);

describe('LEO Detail', () => {
	it('should display a region and subcat', async () => {
		render(
			<AttractionDetail
				data={attractionDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasRegion =
			attractionDetailTestData.region &&
			detail.textContent?.includes(
				attractionDetailTestData.region,
			);
		const hasSubcat =
			attractionDetailTestData.primaryCategory?.subcatname &&
			detail.textContent?.includes(
				attractionDetailTestData.primaryCategory.subcatname,
			);
		expect(hasRegion).toBeTruthy();
		expect(hasSubcat).toBeTruthy();
	});

	it('should display contact info', async () => {
		render(
			<AttractionDetail
				data={attractionDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasAddress =
			attractionDetailTestData.address &&
			detail.textContent?.includes(
				attractionDetailTestData.address,
			);
		const hasPhone =
			attractionDetailTestData.phone &&
			detail.textContent?.includes(
				attractionDetailTestData.phone,
			);
		const hasEmail =
			attractionDetailTestData.email &&
			detail.textContent?.includes(
				attractionDetailTestData.email,
			);
		const hasHoursOfOperations =
			detail.querySelector('.hours-open');
		expect(hasAddress).toBeTruthy();
		expect(hasPhone).toBeTruthy();
		expect(hasEmail).toBeTruthy();
		expect(hasHoursOfOperations).toBeTruthy();
	});

	it('should display trip advisor', async () => {
		render(
			<AttractionDetail
				data={attractionDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasTripAdvisor =
			attractionDetailTestData.tripAdvisor?.rankText &&
			detail.textContent?.includes(
				attractionDetailTestData.tripAdvisor?.rankText,
			);
		expect(hasTripAdvisor).toBeTruthy();
	});

	it('should display accordion', async () => {
		render(
			<AttractionDetail
				data={attractionDetailTestData}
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
			<AttractionDetail
				data={attractionDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
