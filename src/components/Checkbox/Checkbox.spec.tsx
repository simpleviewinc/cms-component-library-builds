/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import Checkbox from './Checkbox';

expect.extend(toHaveNoViolations);

const id = 'save-login';
const label = 'Remember me';
const hint = 'Save my login details for next time.';
const sizes: ('sm' | 'lg')[] = ['sm', 'lg'];

describe('Checkbox', () => {
	it('renders a checkbox', () => {
		render(
			<Checkbox
				label={label}
				hint={hint}
				id={id}
				value={id}
				data-testid='checkbox'
			/>,
		);
		const checkbox = screen.getByTestId('checkbox');

		expect(checkbox).toBeInTheDocument();
	});

	it('should render the label and hint', () => {
		render(
			<Checkbox
				label={label}
				hint={hint}
				id={id}
				value={id}
				data-testid='checkbox'
			/>,
		);
		expect(screen.getByText(label)).toBeInTheDocument();
		expect(screen.getByText(hint)).toBeInTheDocument();
	});

	it('should apply the size prop', () => {
		render(
			<>
				{sizes.map((size) => (
					<Checkbox
						label={label}
						hint={hint}
						id={id}
						value={id}
						variant={size}
						data-testid={size}
						key={size}
					/>
				))}
			</>,
		);

		sizes.forEach((size) => {
			const checkbox = screen.getByTestId(size);
			expect(checkbox.parentElement?.parentElement).toHaveClass(
				size,
			);
		});
	});

	it('should apply the disabled prop', () => {
		const disabled = true;
		render(
			<Checkbox
				label={label}
				hint={hint}
				id={id}
				value={id}
				data-testid='checkbox'
				disabled={disabled}
			/>,
		);
		expect(screen.getByRole('checkbox')).toBeDisabled();
	});

	it('should apply the indeterminate prop', () => {
		const indeterminate = true;
		render(
			<Checkbox
				label={label}
				hint={hint}
				id={id}
				value={id}
				data-testid='checkbox'
				indeterminate={indeterminate}
			/>,
		);
		const checkbox = screen
			.getByTestId('checkbox')
			.getAttribute('aria-checked');
		expect(checkbox).toBe('mixed');
	});

	it('should toggle the data-state on click', async () => {
		const user = userEvent.setup();
		render(
			<Checkbox
				label={label}
				hint={hint}
				id={id}
				value={id}
				data-testid='checkbox'
			/>,
		);
		const checkbox = screen.getByRole('checkbox');

		const initialDataState = checkbox.getAttribute('data-state');
		expect(initialDataState).toBe('off');

		await user.click(checkbox);
		await waitFor(() => {
			const postClickDataState =
				checkbox.getAttribute('data-state');
			expect(postClickDataState).toBe('on');
		});
	});

	it('should render children if passed in', () => {
		render(
			<Checkbox
				label={label}
				hint={hint}
				id={id}
				value={id}
				data-testid='checkbox'
			>
				<div data-testid='child'>
					<p>hi</p>
				</div>
			</Checkbox>,
		);

		const checkbox = screen.getByLabelText(label);
		const child = screen.getByTestId('child');

		expect(checkbox).toBeVisible();
		expect(child).toBeVisible();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Checkbox
				label={label}
				hint={hint}
				id={id}
				value={id}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
