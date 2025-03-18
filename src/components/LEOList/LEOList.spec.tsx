/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOList from './LEOList';

expect.extend(toHaveNoViolations);

// NOTE: Nothing functional here to test, only some visual styles,
// all sub-components already thoroughly tested.

describe('LEOList', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOList />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
