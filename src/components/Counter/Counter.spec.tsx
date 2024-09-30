/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

expect.extend(toHaveNoViolations);

describe('Counter', () => {
	it('should set the minValue', () => {
		render(
			<Counter
				minValue={1}
				value={1}
			/>,
		);

		const minusButton = screen.getByRole('button', {
			name: 'Minus button',
		});

		expect(minusButton).toHaveAttribute('disabled');
	});

	it('should set the maxValue', () => {
		render(
			<Counter
				maxValue={10}
				value={10}
			/>,
		);

		const plusButton = screen.getByRole('button', {
			name: 'Plus button',
		});
		expect(plusButton).toHaveAttribute('disabled');
	});

	it('should trigger onValueChange callback when the input value is changed', async () => {
		const cb = jest.fn();
		const startValue = 10;

		render(
			<Counter
				value={startValue}
				onValueChange={cb}
				data-testid='counter'
			/>,
		);

		const user = userEvent.setup();

		const counter = screen.getByTestId('counter');
		const input = counter.querySelector('input');
		if (input) await user.type(input, '6');

		expect(cb).toHaveBeenCalledWith(6);
		expect(cb).toHaveBeenCalledTimes(1);
	});

	it('should trigger onValueChange callback when the minus button is clicked', async () => {
		const cb = jest.fn();
		const startValue = 10;

		render(
			<Counter
				value={startValue}
				onValueChange={cb}
			/>,
		);

		const user = userEvent.setup();
		const minusButton = screen.getByRole('button', {
			name: 'Minus button',
		});

		await user.click(minusButton);

		expect(cb).toHaveBeenCalledWith(9);
		expect(cb).toHaveBeenCalledTimes(1);
	});

	it('should trigger onValueChange callback when the plus button is clicked', async () => {
		const cb = jest.fn();
		const startValue = 10;

		render(
			<Counter
				value={startValue}
				onValueChange={cb}
			/>,
		);

		const user = userEvent.setup();
		const plusButton = screen.getByRole('button', {
			name: 'Plus button',
		});

		await user.click(plusButton);

		expect(cb).toHaveBeenCalledWith(11);
		expect(cb).toHaveBeenCalledTimes(1);
	});
	it('it should render the start value of the counter', () => {
		render(
			<Counter
				value={10}
				data-testid='counter'
			/>,
		);

		const counter = screen.getByTestId('counter');
		const input = counter.querySelector('input');

		expect(input).toHaveValue(10);
	});

	it('it should render a number input', () => {
		render(<Counter data-testid='counter' />);

		const counter = screen.getByTestId('counter');
		const input = counter.querySelector('input');
		expect(input).toBeInTheDocument();
		expect(input).toHaveAttribute('name', 'counter-input');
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
