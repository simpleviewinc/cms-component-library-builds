/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Postcard from './Postcard';
import * as testData from '../../utils/test-data';
import styles from './Postcard.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';
import { AssetType } from '../../types/data-types';

expect.extend(toHaveNoViolations);

jest.mock('use-resize-observer', () => ({
	__esModule: true,
	default: jest.fn(() => jest.fn()),
}));

const listingsCategoryMap = {
	accommodation: [1],
	restaurant: [2],
	attraction: [3],
	tour: [4],
};

const cloudinaryUrl =
	'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_250,q_75,w_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg';

const url: AssetType = {
	_id: '123',
	type: 'image',
	thumbnail: cloudinaryUrl,
};

describe('Postcard', () => {
	it('renders a sponsored postcard', () => {
		render(
			<Postcard
				data={{
					...testData.restaurant,
					isDTN: true,
					asset: url,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasSponsoredText = postcard.textContent
			?.toLowerCase()
			.includes('sponsored');

		expect(hasSponsoredText).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		render(
			<Postcard
				data={{
					...testData.slide,
					asset: url,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-postcard'
				heading={3}
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const titleIsH3 =
			postcard.querySelector(`.${styles.title}`)?.tagName ===
			'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders links', () => {
		render(
			<Postcard
				data={{
					...testData.restaurant,
					asset: url,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasLinks = Array.from(
			postcard.querySelectorAll(
				`${styles['postcard-title']} a, .img-cont a`,
			),
		).every(
			(a) =>
				a.getAttribute('href') ===
				testData.restaurant.link?.url,
		);

		expect(hasLinks).toBeTruthy();
	});

	it('toggles the Tripbuilder button', async () => {
		const user = userEvent.setup();

		render(
			<Postcard
				data={{
					...testData.restaurant,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const tbButton = postcard.querySelector(
			`.${mediaStyles['tb-button']}`,
		) as HTMLButtonElement;
		const tbIcon = tbButton.querySelector('svg');

		await user.click(tbButton);

		expect(
			tbIcon?.getAttribute('data-prefix') === 'fas',
		).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Postcard
				data={{
					...testData.slide,
					asset: url,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-postcard'
			/>,
		);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
