/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import RadioGroup from './RadioGroup';
import RadioButton from '../RadioButton';

expect.extend(toHaveNoViolations);

const name = 'test-form';
const defaultValue = 'test1-value';
const sizes: ('sm' | 'lg')[] = ['sm', 'lg'];
const testChildren = (
	<RadioButton
		id='test1'
		value='test1-value'
		label='Remember me'
		hint='The value is "test1-value"'
	/>
);

describe('RadioGroup', () => {
	it('renders a radio group component', () => {
		render(
			<RadioGroup
				groupName={name}
				defaultValue={defaultValue}
				data-testid='radio-button'
			>
				{testChildren}
			</RadioGroup>,
		);
		const radioBtn = screen.getByTestId('radio-button');

		expect(radioBtn).toBeInTheDocument();
	});

	it('should apply the size prop', () => {
		render(
			<>
				{sizes.map((size) => (
					<RadioGroup
						groupName={name}
						sizeVariant={size}
						data-testid={size}
						key={size}
					/>
				))}
			</>,
		);

		sizes.forEach((size) => {
			const radio = screen.getByTestId(size);
			expect(radio).toHaveClass(size);
		});
	});

	it('should apply the variant prop', () => {
		render(
			<RadioGroup
				groupName={name}
				variant='button'
				data-testid='button'
				key='button'
			/>,
		);

		const radio = screen.getByTestId('button');
		expect(radio).toHaveClass('button');
	});

	it('should apply the default value', () => {
		render(
			<RadioGroup
				groupName={name}
				defaultSelectionValue={defaultValue}
				data-testid='radio-button'
			>
				<RadioButton
					id='test1'
					value='test1-value'
					label='Remember me'
					hint='The value is "test1-value"'
					data-testid='button-default'
				/>
			</RadioGroup>,
		);
		const radioBtn = screen.getByTestId('button-default');

		const initialDataState = radioBtn.getAttribute('data-state');
		expect(initialDataState).toBe('on');
	});

	it('should apply the correct props to children', async () => {
		render(
			<RadioGroup
				groupName='test-form'
				sizeVariant='sm'
			>
				<RadioButton
					id='test1'
					value='test1-value'
					label='Remember me'
					hint='The value is "test1-value"'
				/>
			</RadioGroup>,
		);

		const radioButton = screen.getByLabelText('Remember me');

		expect(radioButton).toHaveAttribute('id', 'test1');
		expect(radioButton).toHaveAttribute('value', 'test1-value');
		expect(radioButton).toHaveAttribute('aria-checked', 'false');
		expect(radioButton).toHaveAttribute('name', 'test-form');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<RadioGroup groupName={name}>{testChildren}</RadioGroup>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
