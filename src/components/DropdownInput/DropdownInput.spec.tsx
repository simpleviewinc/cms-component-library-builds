/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DropdownInput from './DropdownInput';

expect.extend(toHaveNoViolations);

const options = [
	{
		value: 'one',
		label: 'One',
	},
	{
		value: 'two',
		label: 'Two',
	},
	{
		value: 'three',
		label: 'Three',
	},
];

const name = 'test-name';

const label = 'test-label';

describe('DropdownInput', () => {
	it('should apply the label and name props correctly', () => {
		render(
			<DropdownInput
				options={options}
				name={name}
				label={label}
			/>,
		);

		const input = screen.getByLabelText(label);

		expect(input).toHaveAttribute('name', `${name}-search`);
	});

	it('should apply the hint prop correctly', () => {
		render(
			<DropdownInput
				options={options}
				name={name}
				label={label}
				hint='Test Hint'
			/>,
		);
		const hint = screen.getByText('Test Hint');

		expect(hint).toBeInTheDocument();
	});

	it('should apply the placeholder prop correctly', () => {
		render(
			<DropdownInput
				options={options}
				name={name}
				label={label}
				placeholder='Test Placeholder'
			/>,
		);
		const input = screen.getByPlaceholderText('Test Placeholder');

		expect(input).toBeInTheDocument();
	});

	it('should apply native props passed in', () => {
		render(
			<DropdownInput
				options={options}
				name={name}
				label={label}
				disabled
			/>,
		);
		const input = screen.getByLabelText(label);

		expect(input).toBeDisabled();
	});

	it('should apply the `defaultValue` prop correctly', () => {
		render(
			<DropdownInput
				options={options}
				name={name}
				label={label}
				defaultValue='two'
			/>,
		);
		const searchEl = screen.getByLabelText(label);
		const selectEl = screen.getByTestId(
			'dropdown-input-selectfield',
		);

		expect(searchEl).toHaveValue('Two');
		expect(selectEl).toHaveValue('two');
	});

	it('should apply the `labelHidden` prop correctly', () => {
		render(
			<DropdownInput
				options={options}
				name={name}
				label={label}
				labelHidden
			/>,
		);
		const searchEl = screen.getByText(label);

		expect(searchEl).toHaveClass('sr-only');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<DropdownInput
				options={options}
				name={name}
				label={label}
			/>,
		);

		const results = await axe(container, {
			rules: {
				// False positive on `role="combobox"`
				'aria-allowed-role': { enabled: false },
			},
		});

		expect(results).toHaveNoViolations();
	});
});
