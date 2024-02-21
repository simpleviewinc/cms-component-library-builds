/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { LinkAsset } from '../Link';
import SlideMedia from './SlideMedia';
import styles from './SlideMedia.module.css';

expect.extend(toHaveNoViolations);

const link: LinkAsset = {
	url: 'https://kylejorve.com',
};
const ariaLabelContent = 'This is an aria-label';
const asset = {
	sources: [
		{
			imageUrl:
				'https://kylejorve.com/images/gallery/pendrakes-chamber/final/kyle-jorve_pendrakes-chamber-1920.jpg',
		},
	],
	defaultSource: {
		imageUrl:
			'https://kylejorve.com/images/gallery/pendrakes-chamber/final/kyle-jorve_pendrakes-chamber-640.jpg',
	},
	videoAltText: 'This is the video atlText',
	videoSource: 'https://www.youtube.com/watch?v=UYvYYGDJ8Ko',
};

describe('SlideMedia', () => {
	it('renders an image', () => {
		render(
			<SlideMedia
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
			<SlideMedia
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
			<SlideMedia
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
			<SlideMedia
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
			<SlideMedia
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
			<SlideMedia
				asset={asset}
				type='image'
				ariaLabel={ariaLabelContent}
				hasTripBuilder
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
