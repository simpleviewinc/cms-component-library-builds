/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { listingsCategoryMapping } from '../../../utils/test-data/LEO/ListingTestData';
import eventData from '../../../utils/test-data/LEO/EventTestData';
import { GenerateSourcesProps } from '../../../hooks';
import LEOSlide from '../LEOSlide';
import styles from '../LEOSlide.module.css';

expect.extend(toHaveNoViolations);

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 768,
		aspect: 332 / 230,
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 2160,
			aspect: 332 / 230,
		},
		{
			minScreenWidth: '768px',
			width: 1024,
			aspect: 332 / 230,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

describe('Event LEO Slide', () => {
	it('renders event data', () => {
		const ticketLinks = 'https://www.simpleviewinc.com/';
		render(
			<LEOSlide
				data={eventData[0]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				buyTicketsUrl={ticketLinks}
				ticketUpgradesUrl={ticketLinks}
				data-testid='test-leo-slide'
			/>,
		);
		const slide = screen.getByTestId('test-leo-slide');
		const hasDateStickerLeft = !!slide.querySelector(
			`.${styles['date-sticker-left']}`,
		);
		const hasDateSticker = !!slide.querySelector(
			`.${styles['date-sticker']}`,
		);
		const hasListingTitle =
			eventData[0].listing?.title &&
			slide.textContent?.includes(eventData[0].listing.title);
		const hasCategory =
			eventData[0].categories?.length &&
			eventData[0].categories?.[0]?.catname &&
			slide.textContent?.includes(
				eventData[0].categories[0].catname,
			);
		const hasTicketsLink = slide.querySelector(
			`.${styles['buy-tickets-button']}`,
		);
		const hasTicketUpgradesLink = slide.querySelector(
			`.${styles['ticket-upgrades-button']}`,
		);

		expect(hasDateStickerLeft).toBeTruthy();
		expect(hasDateSticker).toBeTruthy();
		expect(hasListingTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(
			hasTicketsLink &&
				hasTicketsLink.getAttribute('href') === ticketLinks,
		).toBeTruthy();
		expect(
			hasTicketUpgradesLink &&
				hasTicketUpgradesLink.getAttribute('href') ===
					ticketLinks,
		).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				data={eventData[0]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
