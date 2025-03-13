/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { listingsCategoryMapping } from '../../../utils/test-data/LEO/ListingTestData';
import OfferDetail from './OfferDetail';
import { offerDetailTestData } from '../../../utils/test-data/LEO/detail/OfferDetailTestData';

expect.extend(toHaveNoViolations);

describe('LEO Detail', () => {
  it('should display a region and date range', async () => {
    render(
      <OfferDetail
        data={offerDetailTestData}
        listingsCategoryMap={listingsCategoryMapping}
        data-testid='test-detail'
      />,
    );
    const detail = screen.getByTestId('test-detail');

    const hasVenue =
      offerDetailTestData.venue &&
      detail.textContent?.includes(
        offerDetailTestData.venue.title,
      );
    const hasDateRange =
      offerDetailTestData.dateRange &&
      detail.textContent?.includes(offerDetailTestData.dateRange);
    expect(hasVenue).toBeTruthy();
    expect(hasDateRange).toBeTruthy();
  });

  it('should display contact info', async () => {
    render(
      <OfferDetail
        data={offerDetailTestData}
        listingsCategoryMap={listingsCategoryMapping}
        data-testid='test-detail'
      />,
    );
    const detail = screen.getByTestId('test-detail');

    const hasAddress =
      offerDetailTestData.address &&
      detail.textContent?.includes(offerDetailTestData.address);
    expect(hasAddress).toBeTruthy();
  });

  it('should display accordion', async () => {
    render(
      <OfferDetail
        data={offerDetailTestData}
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
      <OfferDetail
        data={offerDetailTestData}
        listingsCategoryMap={listingsCategoryMapping}
      />,
    );
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});
