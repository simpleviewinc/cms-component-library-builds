/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Weather from './Weather';

expect.extend(toHaveNoViolations);

describe('Weather', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Weather />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});