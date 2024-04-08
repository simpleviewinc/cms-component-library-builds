/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { LinkAsset } from '../Link';
import ListingMedia from './ListingMedia';
import styles from './ListingMedia.module.css';

expect.extend(toHaveNoViolations);

const link: LinkAsset = {
	url: 'https://simpleviewinc.com',
};
const ariaLabelContent = 'This is an aria-label';
const singleImageAsset = [
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
				},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=375&auto=format&fit=crop',
		},
		altText: 'alt text 1',
		id: '1',
	}
];
const multipleImageAssets = [
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
				},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=375&auto=format&fit=crop',
		},
		altText: 'alt text 1',
		id: '1',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 2',
		id: '2',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 3',
		id: '3',
	},
];

describe('ListingMedia', () => {
	it('renders single image asset correctly', () => {
    render(
      <ListingMedia asset={singleImageAsset} />
    );
    const imageElement = screen.getByAltText(`${singleImageAsset[0].altText}`);
    expect(imageElement).toBeInTheDocument();
  });

	it('renders multiple image assets correctly', () => {
    render(
      <ListingMedia data-testId='listing-media' asset={multipleImageAssets} />
    );
    const imageElements = screen.getByTestId('listing-media').querySelectorAll('.swiper-slide');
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
				asset={singleImageAsset}
				data-testid='test-listing-media'
				link={link}
				aria-label={ariaLabelContent}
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
				asset={singleImageAsset}
				data-testid='test-listing-media'
				hasTripBuilder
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
				asset={multipleImageAssets}
				aria-label={ariaLabelContent}
				hasTripBuilder
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
