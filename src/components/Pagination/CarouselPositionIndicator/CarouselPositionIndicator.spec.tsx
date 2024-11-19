/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import CarouselPositionIndicator from './CarouselPositionIndicator';

expect.extend(toHaveNoViolations);

describe('CarouselPositionIndicator', () => {
	it('should provide a default aria-label', () => {
		render(
			<CarouselPositionIndicator
				page={2}
				totalPages={6}
			/>,
		);

		expect(
			screen.getByLabelText(/Page 2 of 6/i),
		).toBeInTheDocument();
	});

	it('should apply the aria-label prop', () => {
		const ariaLabel = 'test-aria-label';

		render(
			<CarouselPositionIndicator
				page={2}
				totalPages={6}
				aria-label={ariaLabel}
			/>,
		);

		expect(screen.getByLabelText(ariaLabel)).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<CarouselPositionIndicator
				page={1}
				totalPages={6}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
