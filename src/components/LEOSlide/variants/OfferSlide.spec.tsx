/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { GenerateSourcesProps } from '../../../hooks';
import offerData from '../../../utils/test-data/LEO/OfferTestData';
import { listingsCategoryMapping } from '../../../utils/test-data/LEO/ListingTestData';
import LEOSlide from '../LEOSlide';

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

const convertStringToDate = (dateString: string | undefined) => {
	if (!dateString) return '';
	const date = new Date(dateString);
	return date.toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	});
};

describe('Offer LEO Slide', () => {
	it('renders restaurant data', () => {
		render(
			<LEOSlide
				data={offerData[0]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-slide'
			/>,
		);

		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			offerData[0].title,
		);

		const category = offerData[0].categories?.[0].categoryname;
		const hasCategory =
			category && slide.textContent?.includes(category);

		const start = convertStringToDate(offerData[0].redeemstart);
		const end = convertStringToDate(offerData[0].redeemend);

		const times = Array.from(
			slide.querySelectorAll('[datetime]'),
		).map((el) => {
			return el.textContent;
		});

		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(times[0]).toEqual(start);
		expect(times[1]).toEqual(end);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				data={offerData[0]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
