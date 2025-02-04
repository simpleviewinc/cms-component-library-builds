/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import PaginatedSlides from './PaginatedSlides';

expect.extend(toHaveNoViolations);

// TODO: Delete `userEvent` if not needed
// TODO: Delete all `TODO` comments in file.

describe('PaginatedSlides', () => {
	it('should render children and pagination', () => {
		render(
			<PaginatedSlides totalPages={5}>
				<p>Paginated Slides</p>
			</PaginatedSlides>,
		);
		expect(
			screen.getByText('Paginated Slides'),
		).toBeInTheDocument();
		expect(
			screen.getAllByRole('navigation', {
				name: 'Pagination',
			}).length,
		).toBe(2);
	});

	it('should hide pagination if `totalPages` is less than 2', async () => {
		render(
			<PaginatedSlides totalPages={1}>
				<p>Paginated Slides</p>
			</PaginatedSlides>,
		);
		expect(
			screen.queryByRole('navigation', {
				name: 'Pagination',
			}),
		).not.toBeInTheDocument();
	});

	it('should show pagination if `totalPages` is less than 2 and `alwaysShowPagination` is true', async () => {
		render(
			<PaginatedSlides
				totalPages={1}
				alwaysShowPagination
			>
				<p>Paginated Slides</p>
			</PaginatedSlides>,
		);
		expect(
			screen.getAllByRole('navigation', {
				name: 'Pagination',
			}).length,
		).toBe(2);
	});

	it('should apply `aria-label` prop', async () => {
		const label = 'my-test-label';
		render(
			<PaginatedSlides
				totalPages={1}
				alwaysShowPagination
				aria-label={label}
			>
				<p>Paginated Slides</p>
			</PaginatedSlides>,
		);
		expect(screen.getByLabelText(label)).toBeInTheDocument();
	});

	it('should apply the `paginationAriaLabel` prop', async () => {
		const label = 'my-test-label';
		render(
			<PaginatedSlides
				totalPages={1}
				alwaysShowPagination
				paginationAriaLabel={label}
			>
				<p>Paginated Slides</p>
			</PaginatedSlides>,
		);
		expect(
			screen.getAllByRole('navigation', {
				name: label,
			}).length,
		).toBe(2);
	});

	it('should fire the `onPageChange` callback', async () => {
		const user = userEvent.setup();
		const onPageChange = jest.fn();
		render(
			<PaginatedSlides
				totalPages={5}
				onPageChange={onPageChange}
			>
				<p>Paginated Slides</p>
			</PaginatedSlides>,
		);
		await user.click(
			screen.getAllByRole('button', { name: 'Next' })[0],
		);
		expect(onPageChange).toHaveBeenCalledTimes(1);
		expect(onPageChange).toHaveBeenCalledWith(2);
		await user.click(
			screen.getByRole('button', { name: 'page 4' }),
		);
		expect(onPageChange).toHaveBeenCalledTimes(2);
		expect(onPageChange).toHaveBeenCalledWith(4);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<PaginatedSlides />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
