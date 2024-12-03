import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import ExitButton from './ExitButton';

expect.extend(toHaveNoViolations);

describe('ExitButton', () => {
	it('should handle the onClick prop natively', async () => {
		const label = 'my-test-label';
		const user = userEvent.setup();
		const onClick = jest.fn();

		render(
			<ExitButton
				label={label}
				onClick={onClick}
			/>,
		);

		const button = screen.getByLabelText(label);
		await user.click(button);

		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<ExitButton />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
