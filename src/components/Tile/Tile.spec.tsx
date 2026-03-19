/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Tile from './Tile';
import { slide } from '../../utils/test-data';
import styles from './Tile.module.css';

expect.extend(toHaveNoViolations);

const slideProps = {
	background: slide.asset.thumbnail,
	title: slide.title,
	link: slide.link,
};

describe('Tile', () => {
	it('renders the correct background image', () => {
		render(
			<Tile
				{...slideProps}
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const imageElement = tile.querySelector(
			`.${styles.image}`,
		) as HTMLDivElement;

		const gradient =
			'linear-gradient(180deg,rgba(12, 17, 29, 0) 0%,rgba(12, 17, 29, 0.55) 100%))';

		expect(imageElement).toHaveStyle(`background-image:
			${gradient}, url("${slide.asset.thumbnail}")`);
	});

	it('renders a title', () => {
		render(
			<Tile
				{...slideProps}
				data-testid='test-tile'
			/>,
		);
		const tile = screen.getByTestId('test-tile');
		const hasTitle = !!tile.textContent?.includes(slide.title);

		expect(hasTitle).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		render(
			<Tile
				{...slideProps}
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
				{...slideProps}
				heading={3}
				data-testid='test-tile'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
