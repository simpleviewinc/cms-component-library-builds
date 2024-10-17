/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import SearchInput from './SearchInput';

expect.extend(toHaveNoViolations);

describe('SearchInput', () => {
	it('should apply the label and name props correctly', () => {
		render(
			<SearchInput
				label='Test Input'
				name='test-input'
			/>,
		);
		const input = screen.getByLabelText('Test Input');

		expect(input).toHaveAttribute('name', 'test-input');
	});

	it('should apply the hint prop correctly', () => {
		render(
			<SearchInput
				label='Test Input'
				name='test-input'
				hint='Test Hint'
			/>,
		);
		const hint = screen.getByText('Test Hint');

		expect(hint).toBeInTheDocument();
	});

	it('should apply the placeholder prop correctly', () => {
		render(
			<SearchInput
				label='Test Input'
				name='test-input'
				placeholder='Test Placeholder'
			/>,
		);
		const input = screen.getByPlaceholderText('Test Placeholder');

		expect(input).toBeInTheDocument();
	});

	it('should apply native props passed in', () => {
		render(
			<SearchInput
				label='Test Input'
				name='test-input'
				disabled
			/>,
		);
		const input = screen.getByLabelText('Test Input');

		expect(input).toBeDisabled();
	});

	it('should apply the `labelHidden` prop correctly', () => {
		render(
			<SearchInput
				label='Test Input'
				name='test-input'
				labelHidden
			/>,
		);
		const input = screen.getByText('Test Input');

		expect(input).toHaveClass('sr-only');
	});

	it('should apply an initial value to the input if one is passed in', () => {
		render(
			<SearchInput
				label='Test Input'
				name='test-input'
				value='test value'
				data-testid='test-input'
			/>,
		);
		const input = screen.getByTestId(
			'test-input',
		) as HTMLInputElement;

		expect(input.value === 'test value').toBeTruthy();
	});

	it('should clear the input when the cancel button is clicked', async () => {
		const user = userEvent.setup();
		render(
			<SearchInput
				label='Test Input'
				name='test-input'
				value='test value'
				data-testid='test-input'
			/>,
		);
		const input = screen.getByTestId(
			'test-input',
		) as HTMLInputElement;
		const cancelButton = screen.getByLabelText(
			'clear search input',
		);

		await user.click(cancelButton);

		await waitFor(() => {
			expect(input.value === '').toBeTruthy();
		});
	});

	it('should fire onChange when the clear button is clicked', async () => {
		const user = userEvent.setup();

		const Wrapper = () => {
			const [value, setValue] = React.useState('test value');
			return (
				<>
					<SearchInput
						label='Test Input'
						name='test-input'
						value={value}
						onChange={(event) =>
							setValue(event.target.value)
						}
						data-testid='test-input'
					/>
					<span data-testid='test-value'>{value}</span>
				</>
			);
		};

		render(<Wrapper />);

		const clearButton = screen.getByLabelText('clear search input');

		await user.click(clearButton);

		const testValue = screen.getByTestId('test-value');

		expect(testValue).toHaveTextContent('');
	});

	it('should accept a `defaultValue`', () => {
		render(
			<SearchInput
				label='Test Input'
				name='test-input'
				defaultValue='test value'
			/>,
		);

		const input = screen.getByLabelText('Test Input');

		expect(input).toHaveValue('test value');
	});

	it('should update when `value` changes', async () => {
		const user = userEvent.setup();
		const Wrapper = () => {
			const [value, setValue] = React.useState('test value');
			return (
				<>
					<SearchInput
						label='Test Input'
						name='test-input'
						value={value}
						onChange={(event) =>
							setValue(event.target.value)
						}
						data-testid='test-input'
					/>
					<button
						onClick={() => setValue('new value')}
						data-testid='test-button'
					/>
				</>
			);
		};

		render(<Wrapper />);

		const input = screen.getByTestId('test-input');
		const button = screen.getByTestId('test-button');

		await user.click(button);

		expect(input).toHaveValue('new value');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<SearchInput
				label='Test Input'
				name='test-input'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
