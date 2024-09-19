/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import PriceScale, { PriceRatingType } from './PriceScale';
import styles from './PriceScale.module.css';

expect.extend(toHaveNoViolations);

describe('Price Scale', () => {
	it('renders a level-1 price scale', () => {
		render(
			<PriceScale
				level={1}
				data-testid='test-price-scale'
			/>,
		);
		const scale = screen.getByTestId('test-price-scale');
		const opaqueChildren = Array.from(scale.children).filter(
			(child) => child.classList.contains(styles['sign-full']),
		);

		expect(opaqueChildren.length === 1).toBeTruthy();
	});

	it('renders a level-2 price scale', () => {
		render(
			<PriceScale
				level={2}
				data-testid='test-price-scale'
			/>,
		);
		const scale = screen.getByTestId('test-price-scale');
		const opaqueChildren = Array.from(scale.children).filter(
			(child) => child.classList.contains(styles['sign-full']),
		);

		expect(opaqueChildren.length === 2).toBeTruthy();
	});

	it('renders a level-3 price scale', () => {
		render(
			<PriceScale
				level={3}
				data-testid='test-price-scale'
			/>,
		);
		const scale = screen.getByTestId('test-price-scale');
		const opaqueChildren = Array.from(scale.children).filter(
			(child) => child.classList.contains(styles['sign-full']),
		);

		expect(opaqueChildren.length === 3).toBeTruthy();
	});

	it('renders a level-4 price scale', () => {
		render(
			<PriceScale
				level={4}
				data-testid='test-price-scale'
			/>,
		);
		const scale = screen.getByTestId('test-price-scale');
		const opaqueChildren = Array.from(scale.children).filter(
			(child) => child.classList.contains(styles['sign-full']),
		);

		expect(opaqueChildren.length === 4).toBeTruthy();
	});

	it('renders a level-5 price scale', () => {
		render(
			<PriceScale
				level={5}
				data-testid='test-price-scale'
			/>,
		);
		const scale = screen.getByTestId('test-price-scale');
		const opaqueChildren = Array.from(scale.children).filter(
			(child) => child.classList.contains(styles['sign-full']),
		);

		expect(opaqueChildren.length === 5).toBeTruthy();
	});

	it('renders a level-1 price scale if the "level" is less than 1', () => {
		render(
			<PriceScale
				level={0 as PriceRatingType}
				data-testid='test-price-scale'
			/>,
		);
		const scale = screen.getByTestId('test-price-scale');
		const opaqueChildren = Array.from(scale.children).filter(
			(child) => child.classList.contains(styles['sign-full']),
		);

		expect(opaqueChildren.length === 1).toBeTruthy();
	});

	it('renders a level-5 price scale if the "level" is greater than 5', () => {
		render(
			<PriceScale
				level={6 as PriceRatingType}
				data-testid='test-price-scale'
			/>,
		);
		const scale = screen.getByTestId('test-price-scale');
		const opaqueChildren = Array.from(scale.children).filter(
			(child) => child.classList.contains(styles['sign-full']),
		);

		expect(opaqueChildren.length === 5).toBeTruthy();
	});

	it('renders a Euros (€) sign', () => {
		render(
			<PriceScale
				level={5}
				sign='€'
				data-testid='test-price-scale'
			/>,
		);

		const scale = screen.getByTestId('test-price-scale');
		expect(scale.textContent === '€€€€€').toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<PriceScale
				level={5}
				sign='€'
				data-testid='test-price-scale'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
