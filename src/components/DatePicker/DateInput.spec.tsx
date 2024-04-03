/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DateInput from './DateInput';

expect.extend(toHaveNoViolations);

describe('DateInput', () => {

	const mockDate = "2024-04-03T00:00:00.000Z";
	const mockSetDate = jest.fn();
	const sizes: ('sm' | 'lg')[] = ['sm', 'lg'];

	afterEach(() => {
		jest.clearAllMocks();
	});

	it('renders Date Input', () => {
		render(
			<DateInput
				date={mockDate}
				setDate={mockSetDate}
				size='sm'
				label='This is a Label'
				name='date-input'
				data-testid='date-input'
			/>,
		);
		const dateInput = screen.getByTestId('date-input');

		expect(dateInput).toBeInTheDocument();
	});

	it('should apply the size prop', () => {
		render(
			<>
				{sizes.map((size) => (
					<DateInput
						date={mockDate}
						setDate={mockSetDate}
						size={size}
						key={size}
						label='This is a Label'
						name='date-input'
						data-testid={size}
					/>
				))}
			</>,
		);

		sizes.forEach((size) => {
			const dateInput = screen.getByTestId(size);
			expect(dateInput).toHaveClass(size);
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<DateInput
				date={mockDate}
				setDate={mockSetDate}
				size='sm'
				label='This is a Label'
				name='date-input'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});