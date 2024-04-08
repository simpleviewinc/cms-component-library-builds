/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { LinkAsset } from '../Link';
import ListingMedia from './ListingMedia';
import styles from './ListingMedia.module.css';

expect.extend(toHaveNoViolations);

const link: LinkAsset = {
	url: 'https://simpleviewinc.com',
};
const ariaLabelContent = 'This is an aria-label';
const asset = {
	sources: [
		{
			imageUrl:
				'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
		},
	],
	defaultSource: {
		imageUrl:
			'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1024&auto=format&fit=crop',
	},
	credits: 'NEOM',
	videoAltText: 'This is the video atlText',
	videoSource: 'https://www.youtube.com/watch?v=UYvYYGDJ8Ko',
};

describe('ListingMedia', () => {
	it('renders an image', () => {
		render(
			<ListingMedia
				asset={asset}
				type='image'
				data-testid='test-slide-media'
			/>,
		);

		const media = screen.getByTestId('test-slide-media');
		const hasImage =
			media.querySelector('.image')?.getAttribute('src') ===
			asset.defaultSource.imageUrl;

		expect(hasImage).toBeTruthy();
	});

	it('renders a link', () => {
		render(
			<ListingMedia
				asset={asset}
				type='image'
				data-testid='test-slide-media'
				link={link}
			/>,
		);

		const media = screen.getByTestId('test-slide-media');
		const hasLink =
			media.querySelector('a')?.getAttribute('href') === link.url;

		expect(hasLink).toBeTruthy();
	});

	it('renders a play button', () => {
		render(
			<ListingMedia
				asset={asset}
				type='video'
				data-testid='test-slide-media'
			/>,
		);

		const media = screen.getByTestId('test-slide-media');

		const hasPlayButton = !!media.querySelector(
			'button.play-button',
		);

		expect(hasPlayButton).toBeTruthy();
	});

	it('renders a tripbuilder button', () => {
		render(
			<ListingMedia
				asset={asset}
				type='image'
				data-testid='test-slide-media'
				hasTripBuilder
			/>,
		);

		const media = screen.getByTestId('test-slide-media');
		const hasTbButton = !!media.querySelector(
			`.${styles['tb-button']}`,
		);

		expect(hasTbButton).toBeTruthy();
	});

	it('toggles the tripbuilder button state', async () => {
		const user = userEvent.setup();

		render(
			<ListingMedia
				asset={asset}
				type='image'
				data-testid='test-slide-media'
				hasTripBuilder
			/>,
		);

		const media = screen.getByTestId('test-slide-media');
		const button = media.querySelector(
			`.${styles['tb-button']}`,
		) as HTMLButtonElement;
		const tbIcon = button.querySelector('svg');

		await user.click(button);

		expect(
			tbIcon?.getAttribute('data-prefix') === 'fas',
		).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<ListingMedia
				asset={asset}
				type='image'
				aria-label={ariaLabelContent}
				hasTripBuilder
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
