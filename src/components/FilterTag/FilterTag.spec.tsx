/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import FilterTag from './FilterTag';

expect.extend(toHaveNoViolations);

describe('FilterTag', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<FilterTag title='test' />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});