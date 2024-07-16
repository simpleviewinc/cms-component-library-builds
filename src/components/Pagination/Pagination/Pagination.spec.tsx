/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Pagination from './Pagination';
import styles from './Pagination.module.css';

expect.extend(toHaveNoViolations);

// TODO: Delete `userEvent` if not needed
// TODO: Delete all `TODO` comments in file.

describe('Pagination', () => {
    it('should not have any testable a11y violations', async () => {
        const fakeCallback = () => {};
		const { container } = render(
            <Pagination
                currentPage={1}
                totalPages={10}
                onClick={fakeCallback}
                />,
        );
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});