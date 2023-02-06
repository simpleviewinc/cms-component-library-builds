import React from 'react';
import { render, screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';
import useLocalStorage from './useLocalStorage';

describe('useLocalStorage', () => {
	beforeEach(() => {
		localStorage.clear();
	});

	it('should keep state and localStorage in sync', async () => {
		const user = userEvent.setup();

		const key = 'jest_test';
		const defaultValue = 'test value';
		const newValue = 'new value';

		const TestComponent = () => {
			const [value, setValue] = useLocalStorage({
				key,
				defaultValue,
			});

			return (
				<>
					<div data-testid='value'>{value}</div>
					<button
						data-testid='button'
						onClick={() => setValue(newValue)}
					>
						Change value
					</button>
				</>
			);
		};

		expect(localStorage.getItem(key)).toBe(null);

		render(<TestComponent />);

		expect(localStorage.getItem(key)).toBe(
			JSON.stringify(defaultValue),
		);
		expect(screen.getByTestId('value').textContent).toBe(
			defaultValue,
		);

		await user.click(screen.getByTestId('button'));

		expect(localStorage.getItem(key)).toBe(
			JSON.stringify(newValue),
		);
		expect(screen.getByTestId('value').textContent).toBe(newValue);
	});

	it('should serialize values', async () => {
		const user = userEvent.setup();

		const key = 'jest_test';
		const defaultValue = { test: 'value' };
		const newValue = { test: 'new value' };

		const TestComponent = () => {
			const [value, setValue] = useLocalStorage({
				key,
				defaultValue,
			});

			return (
				<>
					<div data-testid='value'>{value.test}</div>
					<button
						data-testid='button'
						onClick={() => setValue(newValue)}
					>
						Change value
					</button>
				</>
			);
		};

		expect(localStorage.getItem(key)).toBe(null);

		render(<TestComponent />);

		expect(localStorage.getItem(key)).toBe(
			JSON.stringify(defaultValue),
		);
		expect(screen.getByTestId('value').textContent).toBe(
			defaultValue.test,
		);

		await user.click(screen.getByTestId('button'));

		expect(localStorage.getItem(key)).toBe(
			JSON.stringify(newValue),
		);
		expect(screen.getByTestId('value').textContent).toBe(
			newValue.test,
		);
	});
});
