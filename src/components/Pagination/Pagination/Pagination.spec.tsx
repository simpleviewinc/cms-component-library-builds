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
    it('should trigger onClick callback for number buttons', async () => {
        const cb = jest.fn();
        const user = userEvent.setup();
        const highlight = 5;

        render(
            <Pagination
                currentPage={highlight}
                totalPages={10}
                onClick={cb}
                data-testid='test-pagination'
            />
        );

        const button = screen.getAllByLabelText(`Pages ${highlight - 1}`)[0] as HTMLElement;

        await user.click(button);
        expect(cb).toHaveBeenCalledWith(highlight - 1);
        expect(cb).toHaveBeenCalledTimes(1);
	});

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

    it('should trigger onClick callback for previous and next buttons', async () => {
        const onClick = jest.fn();
        const user = userEvent.setup();
        const current = 5;

        render(
            <Pagination
                currentPage={current}
                totalPages={10}
                onClick={onClick}
                data-testid='test-pagination'
            />
        );

        const prevButtons = screen.getAllByLabelText('Previous');

        prevButtons.forEach(async (button) => {
            await user.click(button);
            expect(onClick).toHaveBeenCalledWith(current - 1);
            expect(onClick).toHaveBeenCalledTimes(2);
        });

        const nextButtons = screen.getAllByLabelText('Next');

        nextButtons.forEach(async (button) => {
            await user.click(button);
            expect(onClick).toHaveBeenCalledWith(current + 1);
            expect(onClick).toHaveBeenCalledTimes(2);
        });
	});

});