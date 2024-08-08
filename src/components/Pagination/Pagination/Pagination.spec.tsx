/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Pagination from './Pagination';

expect.extend(toHaveNoViolations);

describe('Pagination', () => {
	it('should trigger onClick callback for number buttons', async () => {
		const cb = jest.fn();
		const user = userEvent.setup();
		const highlight = 5;
		const total = 10;

		render(
			<Pagination
				currentPage={highlight}
				totalPages={total}
				handleClick={cb}
				data-testid='test-pagination'
			/>,
		);

		const button = screen.getByRole('button', {
			name: `page ${total} - last page`,
		});

		await user.click(button);
		expect(cb).toHaveBeenCalledWith(total);
		expect(cb).toHaveBeenCalledTimes(1);
	});

	it('should not have any testable a11y violations', async () => {
		const fakeCallback = () => {};
		const { container } = render(
			<Pagination
				currentPage={1}
				totalPages={10}
				handleClick={fakeCallback}
			/>,
		);
		const results = await axe(container, {
			rules: {
				// Turning off unique landmarks as we have mobile and desktop pagination
				// that show in the screen one at a time and require the same aria label
				'landmark-unique': { enabled: false },
			},
		});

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
			/>,
		);

		const lastButton = screen.getByRole('button', {
			name: `page ${total} - last page`,
		});

		const currentButton = screen.getByRole('button', {
			current: 'page',
		});

		const highlight = currentButton.querySelector(
			'span',
		) as HTMLElement;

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
				handleClick={onClick}
				data-testid='test-pagination'
			/>,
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
