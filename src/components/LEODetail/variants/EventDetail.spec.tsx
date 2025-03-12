/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { listingsCategoryMapping } from '../../../utils/test-data/LEO/ListingTestData';
import EventDetail from './EventDetail';
import { eventDetailTestData } from '../../../utils/test-data/LEO/detail/EventDetailTestData';

expect.extend(toHaveNoViolations);

describe('LEO Detail', () => {
  it('should display a region and subcat', async () => {
    render(
      <EventDetail
        data={eventDetailTestData}
        listingsCategoryMap={listingsCategoryMapping}
        data-testid='test-detail'
      />,
    );
    const detail = screen.getByTestId('test-detail');

    const hasVenue =
      eventDetailTestData.venue &&
      detail.textContent?.includes(
        eventDetailTestData.venue.title,
      );
    const hasDateRange =
      eventDetailTestData.dateRange &&
      detail.textContent?.includes(
        eventDetailTestData.dateRange,
      );
    expect(hasVenue).toBeTruthy();
    expect(hasDateRange).toBeTruthy();
  });

  it('should display contact info', async () => {
    render(
      <EventDetail
        data={eventDetailTestData}
        listingsCategoryMap={listingsCategoryMapping}
        data-testid='test-detail'
      />,
    );
    const detail = screen.getByTestId('test-detail');

    const hasAddress =
      eventDetailTestData.address &&
      detail.textContent?.includes(
        eventDetailTestData.address,
      );
    const hasPhone =
      eventDetailTestData.phone &&
      detail.textContent?.includes(
        eventDetailTestData.phone,
      );
    const hasEmail =
      eventDetailTestData.email &&
      detail.textContent?.includes(
        eventDetailTestData.email,
      );
    const hasTimes =
      eventDetailTestData.time &&
      detail.textContent?.includes(eventDetailTestData.time);
    expect(hasAddress).toBeTruthy();
    expect(hasPhone).toBeTruthy();
    expect(hasEmail).toBeTruthy();
    expect(hasTimes).toBeTruthy();
  });

  it('should display event detail text', async () => {
    render(
      <EventDetail
        data={eventDetailTestData}
        listingsCategoryMap={listingsCategoryMapping}
        data-testid='test-detail'
      />,
    );
    const detail = screen.getByTestId('test-detail');

    const hasPresentedBy =
      eventDetailTestData.presentedBy &&
      detail.textContent?.includes(eventDetailTestData.presentedBy);
    const hasPrice =
      eventDetailTestData.price &&
      detail.textContent?.includes(eventDetailTestData.price);
    const hasRecurrences =
      eventDetailTestData.recurrence &&
      detail.textContent?.includes(eventDetailTestData.recurrence);

    expect(hasPresentedBy).toBeTruthy();
    expect(hasPrice).toBeTruthy();
    expect(hasRecurrences).toBeTruthy();
  });

  it('should display accordion', async () => {
    render(
      <EventDetail
        data={eventDetailTestData}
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
      <EventDetail
        data={eventDetailTestData}
        listingsCategoryMap={listingsCategoryMapping}
      />,
    );
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});
