/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Typography from './Typography';

expect.extend(toHaveNoViolations);

describe('Typography', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Typography />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
