/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import StarScale from './StarScale';

describe('Star Scale', () => {
	it('renders a level 3 star scale', () => {
		render(
			<StarScale
				level={3}
				data-testid='test-star-scale'
			/>,
		);
		const scale = screen.getByTestId('test-star-scale');
		const children = Array.from(scale.children);
		expect(children.length === 3).toBeTruthy();
	});

	it('renders a level 1.5 star scale', () => {
		render(
			<StarScale
				level={1.5}
				data-testid='test-star-scale'
			/>,
		);
		const scale = screen.getByTestId('test-star-scale');
		const children = Array.from(scale.children);
		expect(
			children.length === 2 &&
				children.filter(
					(child) =>
						child.getAttribute('data-icon') === 'star-half',
				).length === 1,
		).toBeTruthy();
	});
});
