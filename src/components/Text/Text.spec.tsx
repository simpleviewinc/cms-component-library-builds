import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Text from './Text';
import TextStyleVariants from './TextStyleVariants';

expect.extend(toHaveNoViolations);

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
						variant={variant}
						data-testid={variant}
						key={variant}
					>
						Lorem ipsum
					</Text>
				))}
			</>,
		);

		variants.forEach((variant) => {
			const text = screen.getByTestId(variant);
			expect(text).toHaveClass(TextStyleVariants[variant]);
		});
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

	it('should not have any testable a11y violations', async () => {
		const children = 'Lorem ipsum';

		const { container } = render(<Text>{children}</Text>);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
