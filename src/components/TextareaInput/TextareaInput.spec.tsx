/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import TextareaInput from './TextareaInput';

expect.extend(toHaveNoViolations);

describe('TextareaInput', () => {
	it('should apply the label and name props correctly', () => {
		render(
			<TextareaInput
				label='Test Input'
				name='test-input'
			/>,
		);
		const input = screen.getByLabelText('Test Input');

		expect(input).toHaveAttribute('name', 'test-input');
	});

	it('should apply the hint prop correctly', () => {
		render(
			<TextareaInput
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
			<TextareaInput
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
			<TextareaInput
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
			<TextareaInput
				label='Test Input'
				name='test-input'
				labelHidden
			/>,
		);
		const input = screen.getByText('Test Input');

		expect(input).toHaveClass('sr-only');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<TextareaInput
				label='Test Input'
				name='test-input'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
