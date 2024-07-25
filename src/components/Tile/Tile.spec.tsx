/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Tile from './Tile';
import { slide, video } from '../../utils/test-data';
import styles from './Tile.module.css';

expect.extend(toHaveNoViolations);

describe('Tile', () => {
	it('renders an image', () => {
		render(
			<Tile
				data={slide}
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
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const hasTitle = !!tile.textContent?.includes(slide.title);

		expect(hasTitle).toBeTruthy();
	});

	it('does not render a video button even if video data is passed in', () => {
		render(
			<Tile
				data={video}
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const button = tile.querySelector('.play-button');

		expect(button).toBeNull();
	});

	it('renders an h3 tag', () => {
		render(
			<Tile
				data={slide}
				heading={3}
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const titleIsH3 =
			tile.querySelector(`.${styles['tile-title']}`)?.tagName ===
			'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Tile
				data={slide}
				heading={3}
				data-testid='test-tile'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
