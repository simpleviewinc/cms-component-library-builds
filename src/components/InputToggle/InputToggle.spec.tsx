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
const helpText = 'Save my login details for next time.';
const sizes: ('small' | 'large')[] = ['small', 'large'];

describe('InputToggle', () => {
	it('renders a toggle', () => {
		render(
			<InputToggle
				label={label}
				helpText={helpText}
				toggleId={toggleId}
				toggleName={toggleName}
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
				helpText={helpText}
				toggleId={toggleId}
				toggleName={toggleName}
				data-testid='input-toggle'
			/>,
		);
		expect(screen.getByText(label)).toBeInTheDocument();
		expect(screen.getByText(helpText)).toBeInTheDocument();
	});

	it('should not render help text', () => {
		render(
			<InputToggle
				label={label}
				toggleId={toggleId}
				toggleName={toggleName}
				data-testid='input-toggle'
			/>,
		);
		expect(screen.queryByText(helpText)).not.toBeInTheDocument();
	});

	it('should apply the size prop', () => {
		render(
			<>
				{sizes.map((size) => (
					<InputToggle
						label={label}
						toggleId={toggleId}
						toggleName={toggleName}
						size={size}
						data-testid={size}
						key={size}
					/>
				))}
			</>,
		);

		sizes.forEach((size) => {
			const toggle = screen.getByTestId(size);
			expect(toggle.parentElement).toHaveClass(size);
		});
	});

	it('should apply the disabled prop', () => {
		const disabled = true;
		render(
			<InputToggle
				label={label}
				helpText={helpText}
				toggleId={toggleId}
				toggleName={toggleName}
				disabled={disabled}
				data-testid='input-toggle'
			/>,
		);
		expect(screen.getByRole('switch')).toBeDisabled();
	});

	it('should toggle the data-state on click', async () => {
		const user = userEvent.setup();
		render(
			<InputToggle
				label={label}
				helpText={helpText}
				toggleId={toggleId}
				toggleName={toggleName}
				initialState={false}
				data-testid='input-toggle'
			/>,
		);
		const toggle = screen.getByRole('switch');

		const initialDataState = toggle.getAttribute('data-state');
		expect(initialDataState).toBe('off');

		await user.click(toggle);
		await waitFor(() => {
			const postClickDataState =
				toggle.getAttribute('data-state');
			expect(postClickDataState).toBe('on');
		});
	});

	it('should apply the initialState prop', async () => {
		const user = userEvent.setup();
		render(
			<InputToggle
				label={label}
				helpText={helpText}
				toggleId={toggleId}
				toggleName={toggleName}
				initialState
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
				helpText={helpText}
				toggleId={toggleId}
				toggleName={toggleName}
				data-testid='input-toggle-a11y'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
