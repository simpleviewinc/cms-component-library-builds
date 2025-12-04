/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { faCat } from '@fortawesome/pro-solid-svg-icons';
import Avatar from './Avatar';

expect.extend(toHaveNoViolations);

describe('Avatar', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Avatar avatarDefaultAsset={{ def: faCat }} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
