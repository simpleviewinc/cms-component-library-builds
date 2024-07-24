import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import CarouselArrows from './CarouselArrows';
const { expect, describe, it } = require('@jest/globals');

expect.extend(toHaveNoViolations);

// This is a test for the Button component
describe('CarouselArrows', () => {
	// test that checks that the size prop is applied
	it('should apply the size prop', () => {
		const sizes = ['small', 'large'];
		// Act
		render(
			<>
				{sizes.map((size) => (
					<CarouselArrows
						size={size as 'small' | 'large'}
						data-testid={size}
						key={size}
						onButtonClick={() => {}}
					/>
				))}
			</>,
		);

		sizes.forEach((size) => {
			const btn = screen.getByTestId(size);
			expect(btn).toHaveClass(size);
		});
	});

	// tests that checks that the disabled props are applied
	it('should apply the disabled prop to the previous button', () => {
		// Arrange
		const disabled = true;
		const buttonFn = () => {};
		// Act
		render(
			<CarouselArrows
				isPrevDisabled={disabled}
				onButtonClick={buttonFn}
			/>,
		);
		// Assert
		expect(screen.getAllByRole('button')[0]).toBeDisabled();
	});

	it('should apply the disabled prop to the next button', () => {
		// Arrange
		const disabled = true;
		const buttonFn = () => {};
		// Act
		render(
			<CarouselArrows
				isNextDisabled={disabled}
				onButtonClick={buttonFn}
			/>,
		);
		// Assert
		expect(screen.getAllByRole('button')[1]).toBeDisabled();
	});

	// test that checks that the onClick prop is applied
	it('should apply the onClick prop', async () => {
		// Arrange
		const onClick = jest.fn();
		const user = userEvent.setup();
		// Act
		render(<CarouselArrows onButtonClick={onClick} />);
		await user.click(screen.getAllByRole('button')[0]);
		// Assert
		expect(onClick).toHaveBeenCalled();
		await user.click(screen.getAllByRole('button')[1]);
		// Assert
		expect(onClick).toHaveBeenCalled();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<CarouselArrows onButtonClick={() => {}} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
	it('should set the variant prop', () => {
		const variants = ['primary', 'outline', 'transparent'];

		render(
			<>
				{variants.map((variant) => (
					<CarouselArrows
						variant={
							variant as
								| 'primary'
								| 'outline'
								| 'transparent'
						}
						data-testid={variant}
						key={variant}
						onButtonClick={() => {}}
					/>
				))}
			</>,
		);

		variants.forEach((variant) => {
			const btn = screen.getByTestId(variant);
			expect(btn).toHaveClass(variant);
		});
	});
});
