/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import RadioButton from './RadioButton';

expect.extend(toHaveNoViolations);

const name = 'save-login';
const label = 'Remember me';
const hint = 'Save my login details for next time.';
const sizes: ('sm' | 'lg')[] = ['sm', 'lg'];

describe('RadioButton', () => {
	it('renders a radio button', () => {
		render(
			<RadioButton
				label={label}
				hint={hint}
				name={name}
				value={name}
				data-testid='radio-button'
			/>,
		);
		const radioBtn = screen.getByTestId('radio-button');

		expect(radioBtn).toBeInTheDocument();
	});

	it('should render the label title and label body', () => {
		render(
			<RadioButton
				label={label}
				hint={hint}
				name={name}
				value={name}
				data-testid='radio-button'
			/>,
		);
		expect(screen.getByText(label)).toBeInTheDocument();
		expect(screen.getByText(hint)).toBeInTheDocument();
	});

	it('should apply the size prop', () => {
		render(
			<>
				{sizes.map((size) => (
					<RadioButton
						label={label}
						hint={hint}
						name={name}
						value={name}
						sizeVariant={size}
						data-testid={size}
						key={size}
					/>
				))}
			</>,
		);

		sizes.forEach((size) => {
			const radio = screen.getByTestId(size).parentElement;
			expect(radio?.parentElement).toHaveClass(size);
		});
	});

	it('should apply the button as a radio button', () => {
		render(
			<RadioButton
				label={label}
				hint={hint}
				name={name}
				value={name}
				variant='button'
				data-testid='button'
				key='button'
			/>
		);
			const radio = screen.getByTestId('button').parentElement;
			expect(radio?.parentElement).toHaveClass('button');
	});

	it('should apply the disabled prop', () => {
		const disabled = true;
		render(
			<RadioButton
				label={label}
				hint={hint}
				name={name}
				value={name}
				disabled={disabled}
			/>,
		);
		expect(screen.getByRole('radio')).toBeDisabled();
	});

	it('should apply the checked prop', () => {
		render(
			<RadioButton
				label={label}
				hint={hint}
				name={name}
				checked
				readOnly
				value={name}
				data-testid='checked-radio-button'
			/>,
		);
		const radio = screen.getByTestId('checked-radio-button');
		expect(radio.getAttribute('data-state')).toBe('on');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<RadioButton
				label={label}
				hint={hint}
				name={name}
				value={name}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
