/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Pagination from './Pagination';
import styles from './Pagination.module.css';

expect.extend(toHaveNoViolations);

// TODO: Delete `userEvent` if not needed
// TODO: Delete all `TODO` comments in file.

describe('Pagination', () => {
    afterEach(cleanup);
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

    it('should apply the totalPages prop', () => {
        const total = 10;
		render(
            <Pagination
                currentPage={1}
                totalPages={total}
                data-testid='test-pagination-1'
            />
        );
		const pagination = screen.getByTestId('test-pagination-1');
        const lastButton = pagination.querySelector('.number button:last-of-type') as HTMLElement;

		expect(lastButton.textContent).toEqual(total.toString);
	});
});