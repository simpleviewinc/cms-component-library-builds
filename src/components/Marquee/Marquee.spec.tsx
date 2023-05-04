/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Marquee from './Marquee';
import * as testData from '../../utils/test-data';
import styles from './Cover.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';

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
		const commonTags = ['div', 'span'];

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
});