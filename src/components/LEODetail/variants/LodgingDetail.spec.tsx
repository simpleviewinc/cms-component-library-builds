/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { listingsCategoryMapping } from '../../../utils/test-data/LEO/ListingTestData';
import { lodgingDetailTestData } from '../../../utils/test-data/LEO/detail/ListingDetailTestData';
import LodgingDetail from './LodgingDetail';

expect.extend(toHaveNoViolations);

describe('LEO Detail', () => {
	it('should display a region and subcat', async () => {
		render(
			<LodgingDetail
				data={lodgingDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasRegion =
			lodgingDetailTestData.region &&
			detail.textContent?.includes(
				lodgingDetailTestData.region,
			);
		const hasSubcat =
			lodgingDetailTestData.primaryCategory?.subcatname &&
			detail.textContent?.includes(
				lodgingDetailTestData.primaryCategory.subcatname,
			);
		expect(hasRegion).toBeTruthy();
		expect(hasSubcat).toBeTruthy();
	});

	it('should display contact info', async () => {
		render(
			<LodgingDetail
				data={lodgingDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasAddress =
			lodgingDetailTestData.address &&
			detail.textContent?.includes(lodgingDetailTestData.address);
		const hasPhone =
			lodgingDetailTestData.phone &&
			detail.textContent?.includes(lodgingDetailTestData.phone);
		const hasEmail =
			lodgingDetailTestData.email &&
			detail.textContent?.includes(
				lodgingDetailTestData.email,
			);
		expect(hasAddress).toBeTruthy();
		expect(hasPhone).toBeTruthy();
		expect(hasEmail).toBeTruthy();
	});

	it('should display trip advisor', async () => {
		render(
			<LodgingDetail
				data={lodgingDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasTripAdvisor =
			lodgingDetailTestData.tripAdvisor?.rankText &&
			detail.textContent?.includes(
				lodgingDetailTestData.tripAdvisor?.rankText,
			);
		expect(hasTripAdvisor).toBeTruthy();
	});

	it('should display accordion', async () => {
		render(
			<LodgingDetail
				data={lodgingDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-detail'
			/>,
		);
		const detail = screen.getByTestId('test-detail');

		const hasOverviewTab =
			detail.querySelector('#overview');
		const hasMapTab =
			detail.querySelector('#map');
		expect(hasOverviewTab).toBeInTheDocument();
		expect(hasMapTab).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LodgingDetail
				data={lodgingDetailTestData}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
