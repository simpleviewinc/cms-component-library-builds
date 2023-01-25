// import { render, screen } from '@testing-library/react';
// import userEvent from '@testing-library/user-event';
// import React from 'react';

// import Grid, {
// 	LinkButtonSizes,
// 	LinkButtonStyleVariants,
// } from './Grid';

export default {};

// // This is a test for the Button component
// describe('Button', () => {
// 	// test that checks that children are rendered
// 	it('should render w/ children', () => {
// 		// Arrange
// 		const children = 'Hello World';
// 		// Act
// 		render(<Button>{children}</Button>);
// 		// Assert
// 		expect(screen.getByText(children)).toBeInTheDocument();
// 	});

// 	// test that checks that the variant prop is applied
// 	it('should apply the variant prop', () => {
// 		const variants = Object.keys(
// 			LinkButtonStyleVariants,
// 		) as (keyof typeof LinkButtonStyleVariants)[];
// 		// Act
// 		render(
// 			<>
// 				{variants.map((variant) => (
// 					<Button
// 						variant={variant}
// 						data-testid={variant}
// 						key={variant}
// 					>
// 						test
// 					</Button>
// 				))}
// 			</>,
// 		);

// 		variants.forEach((variant) => {
// 			const btn = screen.getByTestId(variant);
// 			expect(btn).toHaveClass(LinkButtonStyleVariants[variant]);
// 		});
// 	});

// 	// test that checks that the size prop is applied
// 	it('should apply the size prop', () => {
// 		const sizes = Object.keys(
// 			LinkButtonSizes,
// 		) as (keyof typeof LinkButtonSizes)[];
// 		// Act
// 		render(
// 			<>
// 				{sizes.map((size) => (
// 					<Button
// 						size={size}
// 						data-testid={size}
// 						key={size}
// 					>
// 						test
// 					</Button>
// 				))}
// 			</>,
// 		);

// 		sizes.forEach((size) => {
// 			const btn = screen.getByTestId(size);
// 			expect(btn).toHaveClass(LinkButtonSizes[size]);
// 		});
// 	});

// 	// test that checks that the disabled prop is applied
// 	it('should apply the disabled prop', () => {
// 		// Arrange
// 		const disabled = true;
// 		// Act
// 		render(<Button disabled={disabled}>test</Button>);
// 		// Assert
// 		expect(screen.getByRole('button')).toBeDisabled();
// 	});

// 	// test that checks that the onClick prop is applied
// 	it('should apply the onClick prop', async () => {
// 		// Arrange
// 		const onClick = jest.fn();
// 		const user = userEvent.setup();
// 		// Act
// 		render(<Button onClick={onClick}>test</Button>);
// 		await user.click(screen.getByRole('button'));
// 		// Assert
// 		expect(onClick).toHaveBeenCalled();
// 	});

// 	// test that checks that the startIcon prop is applied
// 	it('should apply the startIcon prop', () => {
// 		// Arrange
// 		const startIcon = <b data-testid='icon'>startIcon</b>;
// 		// Act
// 		render(<Button startIcon={startIcon}>test</Button>);
// 		const icon = screen.getByTestId('icon');
// 		// Assert
// 		expect(screen.getByRole('button')).toContainElement(icon);
// 	});

// 	// test that checks that the endIcon prop is applied
// 	it('should apply the endIcon prop', () => {
// 		// Arrange
// 		const endIcon = <b data-testid='icon'>endIcon</b>;
// 		// Act
// 		render(<Button endIcon={endIcon}>test</Button>);
// 		const icon = screen.getByTestId('icon');
// 		// Assert
// 		expect(screen.getByRole('button')).toContainElement(icon);
// 	});

// 	// test that adds a couple classes and checks that they are applied
// 	it('should apply the className prop', () => {
// 		// Arrange
// 		const classes = ['text-class1', 'text-class2'];
// 		const className = classes.join(' ');
// 		// Act
// 		render(<Button className={className}>test</Button>);
// 		// Assert
// 		expect(screen.getByRole('button')).toHaveClass(classes[0]);
// 		expect(screen.getByRole('button')).toHaveClass(classes[1]);
// 	});

// 	// test that adds a class and checks that 'undefined' is not added
// 	it('should not add undefined to the className prop', () => {
// 		// Arrange
// 		const className = 'test-class';
// 		// Act
// 		render(<Button className={className}>test</Button>);
// 		// Assert
// 		expect(screen.getByRole('button')).not.toHaveClass('undefined');
// 	});
// });
