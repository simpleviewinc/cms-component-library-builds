/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import offerData from '../../../utils/test-data/LEO/OfferTestData';
import LEOSlide from '../LEOSlide';
import { createOfferArgs } from '../LEOSlide.stories';

expect.extend(toHaveNoViolations);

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
				{...createOfferArgs(offerData[0])}
				data-testid='test-slide'
			/>,
		);

		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			offerData[0].title,
		);
		const listingTitle = offerData[0].title;
		const hasListingTitle =
			listingTitle && slide.textContent?.includes(listingTitle);

		const start = convertStringToDate(offerData[0].redeemstart);
		const end = convertStringToDate(offerData[0].redeemend);

		const times = Array.from(
			slide.querySelectorAll('[datetime]'),
		).map((el) => {
			return el.textContent;
		});

		expect(hasTitle).toBeTruthy();
		expect(hasListingTitle).toBeTruthy();
		expect(times[0]).toEqual(start);
		expect(times[1]).toEqual(end);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				{...createOfferArgs(offerData[0])}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
