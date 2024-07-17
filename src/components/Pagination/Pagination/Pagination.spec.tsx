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

    it('should apply the currentPage and totalPages props', () => {
        const current = 4;
        const total = 10;
		render(
            <Pagination
                currentPage={current}
                totalPages={total}
                data-testid='test-pagination'
            />
        );

		const pagination = screen.getByTestId('test-pagination');
        const lastButton = pagination.querySelector('.numbers button:last-of-type span') as HTMLElement;
        const highlight = pagination.querySelector('.numbers .current-page span') as HTMLElement;

		expect(lastButton?.textContent)?.toEqual(total?.toString());
		expect(highlight?.textContent)?.toEqual(current?.toString());
	});

    it('should trigger onClick callback for all buttons', async () => {
        const onClick = jest.fn();
        const user = userEvent.setup();

        render(
            <Pagination
                currentPage={4}
                totalPages={10}
                onClick={onClick}
                data-testid='test-pagination'
            />
        );

        const buttons = screen.getAllByRole('button');

        console.log('length', buttons.length);
        buttons.forEach(async (button) => {
            await user.click(button);
            expect(onClick).toHaveBeenCalled();
        });
	});

});