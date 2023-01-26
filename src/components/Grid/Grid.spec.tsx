import { render, screen } from '@testing-library/react';
import React from 'react';

import Grid, { GapArrayOrNumber } from './Grid';

describe('Grid', () => {
	type GridItem = {
		width: string;
		height: string;
		minHeight: string;
		backgroundColor: string;
	};
	let handleGridItems: (num: number) => Array<GridItem>;
	beforeEach(() => {
		handleGridItems = (num) => {
			const gridItemStyles = [];
			const gridBgColor = ['red', 'green', 'blue'];
			for (let i = 0; i < num; i++) {
				const obj = {
					width: '200px',
					height: '200px',
					minHeight: '100%',
					backgroundColor:
						gridBgColor[i % gridBgColor.length],
				};
				gridItemStyles.push(obj);
			}
			return gridItemStyles;
		};
	});
	// test that checks that children are rendered
	it('should render w/ children', () => {
		render(
			<Grid>
				{handleGridItems(12).map((obj) => {
					return (
						<div
							data-testid='grid-item'
							style={obj}
							key={Math.random()}
						/>
					);
				})}
			</Grid>,
		);
		expect(screen.getAllByTestId('grid-item').length).toBe(12);
	});
	it('should apply the "as" prop', () => {
		const commonTags = ['h1', 'div', 'span'];

		render(
			<>
				{commonTags.map((tag) => (
					<Grid
						as={tag as React.ElementType}
						key={tag}
						data-testid={tag}
					>
						Lorem ipsum
					</Grid>
				))}
			</>,
		);

		commonTags.forEach((tag) => {
			const exists =
				screen.getByTestId(tag).tagName.toLowerCase() === tag;
			expect(exists).toBeTruthy();
		});
	});
	it('should apply the cols prop', () => {
		const colOptions = [
			4,
			{
				xs: 1,
				sm: 2,
				md: 3,
				lg: 4,
				xl: 5,
			},
		];
		render(
			<>
				{colOptions.map((cols, i) => (
					<Grid
						cols={cols}
						key={Math.random()}
						data-testid={i}
					/>
				))}
			</>,
		);
		const grid1 = screen.getByTestId(0);
		const grid2 = screen.getByTestId(1);
		expect(grid1).toHaveStyle('--lg-cols:4');
		expect(grid1).toHaveStyle('--xl-cols:4');
		expect(grid2).toHaveStyle('--xs-cols:1');
		expect(grid2).toHaveStyle('--sm-cols:2');
		expect(grid2).toHaveStyle('--md-cols:3');
		expect(grid2).toHaveStyle('--lg-cols:4');
		expect(grid2).toHaveStyle('--xl-cols:5');
	});
	it('should apply the gap prop', () => {
		const gapOptions: GapArrayOrNumber[] = [4, [4, 4]];
		render(
			<>
				{gapOptions.map((gap, i) => (
					<Grid
						gap={gap}
						key={Math.random()}
						data-testid={i}
					/>
				))}
			</>,
		);
		const grid1 = screen.getByTestId(0);
		const grid2 = screen.getByTestId(1);
		expect(grid1).toHaveStyle('--gap: var(--size-4)');
		expect(grid2).toHaveStyle('--gap: var(--size-4) var(--size-4)');
	});
});
