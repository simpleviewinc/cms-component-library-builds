/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import TripBuilder from './TripBuilder';
import styles from './TripBuilder.module.css';

expect.extend(toHaveNoViolations);

describe('TripBuilder', () => {
	it('should render the correct number of trip items', () => {
		render(
			<TripBuilder
				numberOfTripBuilderItems={4}
				data-testid='test-tb'
			/>,
		);
		const tb = screen.getByTestId('test-tb');

		expect(tb).toHaveTextContent('4');
	});

	it('should apply a custom URL', () => {
		render(
			<TripBuilder
				numberOfTripBuilderItems={4}
				tripBuilderPageUrl='/nope/'
				data-testid='test-tb'
			/>,
		);
		const tb = screen.getByTestId('test-tb');

		expect(tb.getAttribute('href') === '/nope/').toBeTruthy();
	});

	it('should apply a custom icon', () => {
		render(
			<TripBuilder
				numberOfTripBuilderItems={4}
				icon={{
					name: 'dinosaur',
				}}
				data-testid='test-tb'
			/>,
		);
		const tb = screen.getByTestId('test-tb');
		const icon = tb.querySelector(
			`.${styles.icon} svg`,
		) as HTMLElement;

		expect(icon.dataset.icon === 'dinosaur').toBeTruthy();
	});

	it('should apply a custom aria-label', () => {
		render(
			<TripBuilder
				numberOfTripBuilderItems={4}
				aria-label='this is a label'
				data-testid='test-tb'
			/>,
		);
		const tb = screen.getByTestId('test-tb');

		expect(
			tb.getAttribute('aria-label') === 'this is a label',
		).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<TripBuilder />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
