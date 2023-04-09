/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import Tile from './Tile';
import { slide, video } from '../../utils/test-data';
import styles from './Tile.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';

describe('Tile', () => {
	it('renders an image', () => {
		render(
			<Tile
				data={slide}
				width='third'
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const hasImage =
			tile
				.querySelector('.img-cont .image')
				?.getAttribute('src') === slide.asset.thumbnail;

		expect(hasImage).toBeTruthy();
	});

	it('renders a title', () => {
		render(
			<Tile
				data={slide}
				width='third'
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const hasTitle = !!tile.textContent?.includes(slide.title);

		expect(hasTitle).toBeTruthy();
	});

	it('renders a video button', () => {
		render(
			<Tile
				data={video}
				width='third'
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const hasVideoButton = !!tile.querySelector(
			`.${mediaStyles['play-button']}`,
		);

		expect(hasVideoButton).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		render(
			<Tile
				data={slide}
				heading={3}
				width='third'
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const titleIsH3 =
			tile.querySelector(`.${styles['tile-title']}`)?.tagName ===
			'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders a full-width tile', () => {
		render(
			<Tile
				data={slide}
				width='full'
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const style = tile.getAttribute('style');
		const tileIsFullWidth =
			style?.includes('--aspect-ratio') &&
			style?.includes('59 / 15');

		expect(tileIsFullWidth).toBeTruthy();
	});

	it('renders a half-width tile', () => {
		render(
			<Tile
				data={slide}
				width='half'
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const style = tile.getAttribute('style');
		const tileIsHalfWidth =
			style?.includes('--aspect-ratio') &&
			style?.includes('29 / 10');

		expect(tileIsHalfWidth).toBeTruthy();
	});

	it('renders a third-width tile', () => {
		render(
			<Tile
				data={slide}
				width='third'
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const style = tile.getAttribute('style');
		const tileIsThirdWidth =
			style?.includes('--aspect-ratio') &&
			style?.includes('15 / 8');

		expect(tileIsThirdWidth).toBeTruthy();
	});

	it('renders a quarter-width tile', () => {
		render(
			<Tile
				data={slide}
				width='quarter'
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const style = tile.getAttribute('style');
		const tileIsQuarterWidth =
			style?.includes('--aspect-ratio') &&
			style?.includes('11 / 6');

		expect(tileIsQuarterWidth).toBeTruthy();
	});
});
