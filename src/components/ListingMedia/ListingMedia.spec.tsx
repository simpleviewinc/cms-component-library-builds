/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { LinkAsset } from '../Link';
import ListingMedia from './ListingMedia';
import { GenerateSourcesProps } from '../../hooks';
import styles from './ListingMedia.module.css';
import createImageFromLeoMedia from '../../stories/utils/createImageFromLeoMedia';

expect.extend(toHaveNoViolations);

const link: LinkAsset = {
	url: 'https://simpleviewinc.com',
};

const generateSourcesParams: Omit<GenerateSourcesProps, 'asset'> = {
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

const singleImageAsset = [
	createImageFromLeoMedia(
		{
			mediathumbfile: '',
			mediaid: 9601,
			mediafile:
				'original_2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg',
			sortorder: 0,
			mediaurl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_250,q_75,w_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg',
			mediathumburl:
				'https://rc.simpleviewcrm.com/images/listings/',
			medianame: 'Simpleview Summit',
			mediadesc: 'Simpleview Summit',
			mediatype: 'Image',
		},
		generateSourcesParams,
	),
];

const multipleImageAssets = [
	{
		mediathumbfile: '',
		mediaid: 9601,
		mediafile:
			'original_2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg',
		sortorder: 0,
		mediaurl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_250,q_75,w_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg',
		mediathumburl: 'https://rc.simpleviewcrm.com/images/listings/',
		medianame: 'Simpleview Summit',
		mediadesc: 'Simpleview Summit',
		mediatype: 'Image',
	},
	{
		mediathumbfile: '',
		mediaid: 9602,
		mediafile:
			'original_3171_TranquiloGolfCourseatFourSeasonsResortOrlando_2030_38ed10b0_c6e4_42f8_8411_514ad2404d6a_fff09f2f-f9a3-40e6-9789-7c9972b3fcb3.jpg',
		sortorder: 0,
		mediaurl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/rc/3171_TranquiloGolfCourseatFourSeasonsResortOrlando_2030_38ed10b0_c6e4_42f8_8411_514ad2404d6a_fff09f2f-f9a3-40e6-9789-7c9972b3fcb3.jpg',
		mediathumburl: 'https://rc.simpleviewcrm.com/images/listings/',
		medianame: 'Test Image 1',
		mediatype: 'Image',
	},
	{
		mediathumbfile: '',
		mediaid: 9603,
		mediafile:
			'original_8734_WaltDisneyWorldSwanDolphinFireworkscta_2027_cf9bbc6e-b8c6-4bf2-a305-a05e600d4f94.jpg',
		sortorder: 0,
		mediaurl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/rc/8734_WaltDisneyWorldSwanDolphinFireworkscta_2027_cf9bbc6e-b8c6-4bf2-a305-a05e600d4f94.jpg',
		mediathumburl: 'https://rc.simpleviewcrm.com/images/listings/',
		medianame: 'Test Image 2',
		mediadesc: 'Test Image 2',
		mediatype: 'Image',
	},
].map((media) => createImageFromLeoMedia(media, generateSourcesParams));

describe('ListingMedia', () => {
	it('renders single image asset correctly', () => {
		render(<ListingMedia assets={singleImageAsset} />);
		const imageElement = screen.getByAltText(
			`${singleImageAsset[0].altText}`,
		);
		expect(imageElement).toBeInTheDocument();
	});

	it('renders multiple image assets correctly', () => {
		render(
			<ListingMedia
				data-testId='listing-media'
				assets={multipleImageAssets}
			/>,
		);
		const imageElements = screen
			.getByTestId('listing-media')
			.querySelectorAll('.swiper-slide');
		let totalSlides = 0;
		imageElements.forEach((el) => {
			if (!el.classList.contains('swiper-slide-duplicate')) {
				totalSlides += 1;
			}
		});

		const multipleImageAssetsCount = multipleImageAssets.length;

		expect(multipleImageAssetsCount).toEqual(totalSlides);
	});

	it('renders a link', () => {
		render(
			<ListingMedia
				assets={singleImageAsset}
				data-testid='test-listing-media'
				link={link}
			/>,
		);

		const media = screen.getByTestId('test-listing-media');
		const hasLink =
			media.querySelector('a')?.getAttribute('href') === link.url;

		expect(hasLink).toBeTruthy();
	});

	it('renders a tripbuilder button', () => {
		render(
			<ListingMedia
				assets={singleImageAsset}
				data-testid='test-listing-media'
				hasTripBuilder
				favoritesData={{
					type: 'listing',
					id: 1,
				}}
			/>,
		);

		const media = screen.getByTestId('test-listing-media');
		const hasTbButton = !!media.querySelector(
			`.${styles['favorites-button']}`,
		);

		expect(hasTbButton).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<ListingMedia
				assets={multipleImageAssets}
				hasTripBuilder
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
