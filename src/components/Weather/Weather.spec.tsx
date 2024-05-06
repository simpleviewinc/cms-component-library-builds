/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Weather from './Weather';
import { weather } from '../../utils/test-data';

expect.extend(toHaveNoViolations);

describe('Weather', () => {
	it('should display valid weather data', () => {
		render(<Weather currentWeather={weather.data.current} />);
		expect(screen.getByText('70°')).toBeInTheDocument();
	});

	it('should wrap the weather data in a link if provided', () => {
		render(
			<Weather
				currentWeather={weather.data.current}
				link={{
					url: 'https://www.simpleviewinc.com',
					target: '_blank',
				}}
			/>,
		);

		expect(screen.getByRole('link')).toHaveAttribute(
			'href',
			'https://www.simpleviewinc.com',
		);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<Weather />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
