import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import Button, {
	LinkButtonSizes,
	LinkButtonStyleVariants,
} from './Button';

// This is a test for the Button component
describe('Button', () => {
	// test that checks that the component renders
	it('should render', () => {
		// Act
		render(<Button>test</Button>);
		// Assert
		expect(screen.getByRole('button')).toBeInTheDocument();
	});

	// test that checks that children are rendered
	it('should render children', () => {
		// Arrange
		const children = 'Hello World';
		// Act
		render(<Button>{children}</Button>);
		// Assert
		expect(screen.getByText(children)).toBeInTheDocument();
	});

	// test that checks that the variant prop is applied
	it('should apply the variant prop', () => {
		// Act
		render(
			<>
				<Button
					variant='primary'
					data-testid='primary'
				>
					test
				</Button>
				<Button
					variant='secondary'
					data-testid='secondary'
				>
					test
				</Button>
				<Button
					variant='tertiary'
					data-testid='tertiary'
				>
					test
				</Button>
				<Button
					variant='link'
					data-testid='link'
				>
					test
				</Button>
				<Button
					variant='inherit'
					data-testid='inherit'
				>
					test
				</Button>
			</>,
		);

		const primary = screen.getByTestId('primary');
		const secondary = screen.getByTestId('secondary');
		const tertiary = screen.getByTestId('tertiary');
		const link = screen.getByTestId('link');
		const inherit = screen.getByTestId('inherit');

		// Assert
		expect(primary).toHaveClass(LinkButtonStyleVariants.primary);
		expect(secondary).toHaveClass(
			LinkButtonStyleVariants.secondary,
		);
		expect(tertiary).toHaveClass(LinkButtonStyleVariants.tertiary);
		expect(link).toHaveClass(LinkButtonStyleVariants.link);
		expect(inherit).toHaveClass(LinkButtonStyleVariants.inherit);
	});

	// test that checks that the size prop is applied
	it('should apply the size prop', () => {
		// Act
		render(
			<>
				<Button
					size='small'
					data-testid='small'
				>
					test
				</Button>
				<Button
					size='medium'
					data-testid='medium'
				>
					test
				</Button>
				<Button
					size='large'
					data-testid='large'
				>
					test
				</Button>
			</>,
		);

		const small = screen.getByTestId('small');
		const medium = screen.getByTestId('medium');
		const large = screen.getByTestId('large');
		// Assert
		expect(small).toHaveClass(LinkButtonSizes.small);
		expect(medium).toHaveClass(LinkButtonSizes.medium);
		expect(large).toHaveClass(LinkButtonSizes.large);
	});

	// test that checks that the disabled prop is applied
	it('should apply the disabled prop', () => {
		// Arrange
		const disabled = true;
		// Act
		render(<Button disabled={disabled}>test</Button>);
		// Assert
		expect(screen.getByRole('button')).toBeDisabled();
	});

	// test that checks that the onClick prop is applied
	it('should apply the onClick prop', async () => {
		// Arrange
		const onClick = jest.fn();
		const user = userEvent.setup();
		// Act
		render(<Button onClick={onClick}>test</Button>);
		await user.click(screen.getByRole('button'));
		// Assert
		expect(onClick).toHaveBeenCalled();
	});

	// test that checks that the startIcon prop is applied
	it('should apply the startIcon prop', () => {
		// Arrange
		const startIcon = <b data-testid='icon'>startIcon</b>;
		// Act
		render(<Button startIcon={startIcon}>test</Button>);
		const icon = screen.getByTestId('icon');
		// Assert
		expect(screen.getByRole('button')).toContainElement(icon);
	});

	// test that checks that the endIcon prop is applied
	it('should apply the endIcon prop', () => {
		// Arrange
		const endIcon = <b data-testid='icon'>endIcon</b>;
		// Act
		render(<Button endIcon={endIcon}>test</Button>);
		const icon = screen.getByTestId('icon');
		// Assert
		expect(screen.getByRole('button')).toContainElement(icon);
	});

	// test that adds a couple classes and checks that they are applied
	it('should apply the className prop', () => {
		// Arrange
		const classes = ['text-class1', 'text-class2'];
		const className = classes.join(' ');
		// Act
		render(<Button className={className}>test</Button>);
		// Assert
		expect(screen.getByRole('button')).toHaveClass(classes[0]);
		expect(screen.getByRole('button')).toHaveClass(classes[1]);
	});

	// test that adds a class and checks that 'undefined' is not added
	it('should not add undefined to the className prop', () => {
		// Arrange
		const className = 'test-class';
		// Act
		render(<Button className={className}>test</Button>);
		// Assert
		expect(screen.getByRole('button')).not.toHaveClass('undefined');
	});
});
