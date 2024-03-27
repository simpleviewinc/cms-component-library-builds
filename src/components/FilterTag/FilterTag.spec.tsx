/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import FilterTag from './FilterTag';

expect.extend(toHaveNoViolations);

describe('FilterTag', () => {
	it('should apply the correct aria-label', () => {
		const title = 'filter-tag-title';

		render(<FilterTag title={title} />);

		expect(
			screen.getByLabelText('Remove filter "filter-tag-title"'),
		).toBeInTheDocument();
	});

	it('should properly display the aria-label override if provided', () => {
		const title = 'filter-tag-title';
		const ariaLabel = 'test-aria-label';

		render(
			<FilterTag
				title={title}
				aria-label={ariaLabel}
			/>,
		);

		expect(screen.getByLabelText(ariaLabel)).toBeInTheDocument();
	});

	it('should pass through intrinsic button props', async () => {
		const title = 'filter-tag-title';

		const mockFn = jest.fn();

		render(
			<FilterTag
				title={title}
				onClick={mockFn}
			/>,
		);

		const button = screen.getByLabelText(
			'Remove filter "filter-tag-title"',
		);

		await userEvent.click(button);

		expect(mockFn).toHaveBeenCalled();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<FilterTag title='test' />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
