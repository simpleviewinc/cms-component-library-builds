/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import DateButton from './DateButton';

expect.extend(toHaveNoViolations);

describe('DateButton', () => {
	it('should pass intrinsic button attributes', async () => {
		const user = userEvent.setup();
		const onClick = jest.fn();

		const ariaLabel = 'test';

		render(
			<DateButton
				dayOfMonth={1}
				aria-label={ariaLabel}
				onClick={onClick}
			/>,
		);

		const button = screen.getByLabelText(ariaLabel);

		await user.click(button);

		expect(onClick).toHaveBeenCalled();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<DateButton dayOfMonth={1} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
