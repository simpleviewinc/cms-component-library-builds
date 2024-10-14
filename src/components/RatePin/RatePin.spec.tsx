/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import RatePin from './RatePin';

expect.extend(toHaveNoViolations);

describe('RatePin', () => {
	it('should apply the rates prop with the default prefix', () => {
		const rate = 234;
		render(
			<RatePin
				data-testid='Rate-Pin'
				rate={rate}
			/>,
		);

		const results = screen.getByTestId('Rate-Pin');
		expect(results.textContent).toContain(rate.toString());
		expect(results.textContent).toBe(`$${rate.toString()}`);
	});

	it('should apply the prefix prop', () => {
		const rate = 234;
		render(
			<RatePin
				data-testid='Rate-Pin'
				rate={rate}
				prefix='%'
			/>,
		);

		const results = screen.getByTestId('Rate-Pin');
		expect(results.textContent).toBe(`%${rate.toString()}`);
	});

	it('should apply the suffix prop', () => {
		const rate = 234;
		render(
			<RatePin
				data-testid='Rate-Pin'
				rate={rate}
				suffix='%'
			/>,
		);

		const results = screen.getByTestId('Rate-Pin');
		expect(results.textContent).toBe(`${rate.toString()}%`);
	});

	it('should apply the rates prop', () => {
		const rate = 234;
		render(
			<RatePin
				data-testid='Rate-Pin'
				rate={rate}
			/>,
		);

		const results = screen.getByTestId('Rate-Pin');
		expect(results.textContent).toContain(rate.toString());
	});

	it('should not have any testable a11y violations', async () => {
		const rate = 10;
		const { container } = render(<RatePin rate={rate} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
