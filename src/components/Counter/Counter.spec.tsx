/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

expect.extend(toHaveNoViolations);

describe('Counter', () => {
	it('it should not exceed the max value of the counter', async () => {
		render(
			<Counter
				max={10}
				startValue={9}
			/>,
		);

		const user = userEvent.setup();

		const plusButton = screen.getByRole('button', {
			name: 'Plus button',
		});

		await user.click(plusButton);
		await user.click(plusButton);

		const input = screen.getByLabelText('Counter');

		expect(input).toHaveValue(10);
	});
	it('it should change the counter value when you click the minus button', async () => {
		const startValue = 10;
		render(<Counter startValue={10} />);

		const user = userEvent.setup();

		const minusButton = screen.getByRole('button', {
			name: 'Minus button',
		});

		await user.click(minusButton);

		const input = screen.getByLabelText('Counter');

		expect(input).toHaveValue(startValue - 1);
	});
	it('it should change the counter value when you click the plus button', async () => {
		const startValue = 10;
		render(<Counter startValue={10} />);

		const user = userEvent.setup();

		const plusButton = screen.getByRole('button', {
			name: 'Plus button',
		});

		await user.click(plusButton);

		const input = screen.getByLabelText('Counter');

		expect(input).toHaveValue(startValue + 1);
	});
	it('it should render the start value of the counter', () => {
		render(<Counter startValue={10} />);

		const input = screen.getByLabelText('Counter');

		expect(input).toHaveValue(10);
	});

	it('it should render a number input', () => {
		render(<Counter />);

		// get input by label
		const input = screen.getByLabelText('Counter');

		expect(input).toBeInTheDocument();
	});

	it('should render the plus and minus buttons', () => {
		render(<Counter />);

		// get button by role and label
		const plusButton = screen.getByRole('button', {
			name: 'Plus button',
		});
		const minusButton = screen.getByRole('button', {
			name: 'Minus button',
		});

		expect(plusButton).toBeInTheDocument();
		expect(minusButton).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<Counter />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
