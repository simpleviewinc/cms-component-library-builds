import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Grid from './Grid';

expect.extend(toHaveNoViolations);

describe('Grid', () => {
	it('should render w/ children', () => {
		render(
			<Grid>
				<div data-testid='grid-item' />
				<div data-testid='grid-item' />
				<div data-testid='grid-item' />
				<div data-testid='grid-item' />
				<div data-testid='grid-item' />
				<div data-testid='grid-item' />
			</Grid>,
		);
		expect(screen.getAllByTestId('grid-item').length).toBe(6);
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

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<Grid />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
