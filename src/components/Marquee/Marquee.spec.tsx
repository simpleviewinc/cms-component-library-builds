/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Marquee from './Marquee';

expect.extend(toHaveNoViolations);

describe('Marquee', () => {
	it('should render w/ children', () => {
		render(
			<Marquee>
				<div data-testid='marquee-item' />
				<div data-testid='marquee-item' />
				<div data-testid='marquee-item' />
				<div data-testid='marquee-item' />
				<div data-testid='marquee-item' />
				<div data-testid='marquee-item' />
			</Marquee>,
		);
		expect(screen.getAllByTestId('marquee-item').length).toBe(6);
	});
	it('should apply the "as" prop', () => {
		const commonTags = ['div', 'span', 'p'];

		render(
			<>
				{commonTags.map((tag) => (
					<Marquee
						as={tag as React.ElementType}
						key={tag}
						data-testid={tag}
					>
						Lorem ipsum
					</Marquee>
				))}
			</>,
		);

		commonTags.forEach((tag) => {
			const exists =
				screen.getByTestId(tag).tagName.toLowerCase() === tag;
			expect(exists).toBeTruthy();
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Marquee>
				<div data-testid='marquee-item'>Lorem ipsum</div>
			</Marquee>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
