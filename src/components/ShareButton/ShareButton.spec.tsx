/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ShareButton from './ShareButton';

expect.extend(toHaveNoViolations);

describe('ShareButton', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(<ShareButton />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
