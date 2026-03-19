/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import CoverBanner from './CoverBanner';
import lodgingCollectionTestData from '../../utils/test-data/collections/LodgingCollectionTestData';
import eventCollectionTestData from '../../utils/test-data/collections/EventCollectionTestData';
import { transformCollectionsToBanner } from '../Banner/Banner.stories';

expect.extend(toHaveNoViolations);

describe('Cover Banner', () => {
	it('renders a banner with image, description and title', () => {
		render(
			<CoverBanner
				{...transformCollectionsToBanner(
					lodgingCollectionTestData[0],
				)}
				data-testid='banner'
			/>,
		);
		const banner = screen.getByTestId('banner');
		const imageEl = screen.getByRole('img', {
			name: lodgingCollectionTestData[0].asset?.alt_text,
		}) as HTMLImageElement;
		const hasTitle = screen.getByText(
			lodgingCollectionTestData[0].title,
		);
		const hasDescription =
			lodgingCollectionTestData[0].description &&
			screen.getByText(lodgingCollectionTestData[0].description);

		expect(banner).toBeInTheDocument();
		expect(hasTitle).toBeInTheDocument();
		expect(hasDescription).toBeTruthy();
		expect(imageEl).toBeInTheDocument();
		if (
			lodgingCollectionTestData[0]?.asset?.resource?.raw
				?.public_id !== undefined
		) {
			expect(imageEl.src).toMatch(
				lodgingCollectionTestData[0].asset?.resource?.raw
					.public_id,
			);
		}
	});

	it('renders a link with custom label', () => {
		const label = 'CTA Button Label';

		render(
			<CoverBanner
				{...transformCollectionsToBanner(
					lodgingCollectionTestData[0],
				)}
				buttonText={label}
			/>,
		);

		const button = screen.getByRole('link', {
			name: label,
		});
		expect(button).toBeInTheDocument();
	});

	it('renders a date', () => {
		render(
			<CoverBanner
				{...transformCollectionsToBanner(
					eventCollectionTestData[0],
				)}
				data-testid='banner'
			/>,
		);
		const banner = screen.getByTestId('banner');
		const hasDateBlock = !!banner.querySelector('.date-sticker');
		expect(hasDateBlock).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const label = 'CTA Button Label';
		const { container } = render(
			<CoverBanner
				{...transformCollectionsToBanner(
					eventCollectionTestData[0],
				)}
				buttonText={label}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
