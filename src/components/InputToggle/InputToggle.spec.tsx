/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import InputToggle from './InputToggle';

expect.extend(toHaveNoViolations);

const toggleId = 'save-login';
const toggleName = 'save-login';
const label = 'Remember me';
const hint = 'Save my login details for next time.';
const sizes: ('sm' | 'lg')[] = ['sm', 'lg'];

describe('InputToggle', () => {
	it('renders a toggle', () => {
		render(
			<InputToggle
				label={label}
				hint={hint}
				id={toggleId}
				name={toggleName}
				data-testid='input-toggle'
			/>,
		);
		const toggle = screen.getByTestId('input-toggle');

		expect(toggle).toBeInTheDocument();
	});

	it('should render the label help text', () => {
		render(
			<InputToggle
				label={label}
				hint={hint}
				id={toggleId}
				name={toggleName}
				data-testid='input-toggle'
			/>,
		);
		expect(screen.getByText(label)).toBeInTheDocument();
		expect(screen.getByText(hint)).toBeInTheDocument();
	});

	it('should not render help text', () => {
		render(
			<InputToggle
				label={label}
				id={toggleId}
				name={toggleName}
				data-testid='input-toggle'
			/>,
		);
		expect(screen.queryByText(hint)).not.toBeInTheDocument();
	});

	it('should apply the size prop', () => {
		render(
			<>
				{sizes.map((size) => (
					<InputToggle
						label={label}
						id={toggleId}
						name={toggleName}
						variant={size}
						data-testid={size}
						key={size}
					/>
				))}
			</>,
		);

		sizes.forEach((size) => {
			const toggle = screen.getByTestId(size).parentElement;
			expect(toggle?.parentElement).toHaveClass(size);
		});
	});

	it('should apply the disabled prop', () => {
		const disabled = true;
		render(
			<InputToggle
				label={label}
				hint={hint}
				id={toggleId}
				name={toggleName}
				disabled={disabled}
				data-testid='input-toggle'
			/>,
		);
		expect(screen.getByRole('switch')).toBeDisabled();
	});

	it('should toggle the checked on click', async () => {
		const user = userEvent.setup();
		render(
			<InputToggle
				label={label}
				hint={hint}
				id={toggleId}
				name={toggleName}
				defaultChecked={false}
				data-testid='input-toggle'
			/>,
		);
		const toggle = screen.getByRole('switch');

		const initialDataState = toggle.getAttribute('checked');
		expect(initialDataState).toBeFalsy();

		await user.click(toggle);
		await waitFor(() => {
			const postClickDataState =
				toggle.getAttribute('data-state');
			expect(postClickDataState).toBeTruthy();
		});
	});

	it('should apply the initialState prop', async () => {
		const user = userEvent.setup();
		render(
			<InputToggle
				label={label}
				hint={hint}
				id={toggleId}
				name={toggleName}
				defaultChecked
				data-testid='input-toggle'
			/>,
		);
		const toggle = screen.getByRole('switch');

		const initialDataState = toggle.getAttribute('data-state');
		expect(initialDataState).toBe('on');

		await user.click(toggle);
		await waitFor(() => {
			const postClickDataState =
				toggle.getAttribute('data-state');
			expect(postClickDataState).toBe('off');
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<InputToggle
				label={label}
				hint={hint}
				id={toggleId}
				name={toggleName}
				data-testid='input-toggle-a11y'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
