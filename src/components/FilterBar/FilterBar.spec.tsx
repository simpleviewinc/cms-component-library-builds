/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import FilterBar from './FilterBar';

expect.extend(toHaveNoViolations);

describe('FilterBar', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<FilterBar />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});