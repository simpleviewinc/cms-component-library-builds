import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import Text, { TextStyleVariants } from './Text';

describe('Text', () => {
	it('should render children', () => {
		const children = 'Lorem ipsum';

		render(<Text>{children}</Text>);

		expect(screen.getByText(children)).toBeInTheDocument();
	});

	it('should apply the variant prop', () => {
		const variants = Object.keys(
			TextStyleVariants,
		) as (keyof typeof TextStyleVariants)[];

		render(
			<>
				{variants.map((variant) => (
					<Text
						variant={variant as TextStyleVariants}
						data-testid={variant}
						key={variant}
					>
						Lorem ipsum
					</Text>
				))}
			</>,
		);
	});

	it('should apply the "as" prop', () => {
		const commonTags = ['h1', 'div', 'p', 'span'];

		render(
			<>
				{commonTags.map((tag) => (
					<Text
						as={tag as React.ElementType}
						key={tag}
						data-testid={tag}
					>
						Lorem ipsum
					</Text>
				))}
			</>,
		);

		commonTags.forEach((tag) => {
			const exists =
				screen.getByTestId(tag).tagName.toLowerCase() === tag;
			expect(exists).toBeTruthy();
		});
	});

	// test that checks that the onClick prop is applied
	it('should apply the onClick prop', async () => {
		// Arrange
		const onClick = jest.fn();
		const user = userEvent.setup();
		// Act
		render(<Text onClick={onClick}>Lorem ipsum</Text>);

		await user.click(screen.getByText('Lorem ipsum'));
		// Assert
		expect(onClick).toHaveBeenCalled();
	});
});
