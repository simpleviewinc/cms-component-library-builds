/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { LinkAsset } from '../Link';
import SlideMedia from './SlideMedia';
import styles from './SlideMedia.module.css';
import { MediaType } from '../../types/shared';

expect.extend(toHaveNoViolations);

const link: LinkAsset = {
	url: 'https://simpleviewinc.com',
};
const ariaLabelContent = 'This is an aria-label';
const imageAsset: MediaType = {
	id: '1',
	type: 'image',
	sources: [
		{
			url: 'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
		},
	],
	defaultSource: {
		url: 'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1024&auto=format&fit=crop',
	},
};

const videoAsset: MediaType = {
	id: '2',
	type: 'video',
	defaultSource: {
		url: 'https://www.youtube.com/watch?v=UYvYYGDJ8Ko',
	},
};

describe('SlideMedia', () => {
	it('renders an image', () => {
		render(
			<SlideMedia
				asset={imageAsset}
				data-testid='test-slide-media'
			/>,
		);

		const media = screen.getByTestId('test-slide-media');
		const hasImage =
			media.querySelector('.image')?.getAttribute('src') ===
			imageAsset.defaultSource.url;

		expect(hasImage).toBeTruthy();
	});

	it('renders a link', () => {
		render(
			<SlideMedia
				asset={imageAsset}
				data-testid='test-slide-media'
				link={link}
				aria-label='Link description'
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
				asset={videoAsset}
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
				asset={imageAsset}
				data-testid='test-slide-media'
				hasTripBuilder
				favoritesData={{
					type: 'listing',
					id: 1,
				}}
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
				asset={imageAsset}
				data-testid='test-slide-media'
				hasTripBuilder
				favoritesData={{
					type: 'listing',
					id: 1,
				}}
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
				asset={imageAsset}
				aria-label={ariaLabelContent}
				hasTripBuilder
				favoritesData={{
					type: 'listing',
					id: 1,
				}}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
