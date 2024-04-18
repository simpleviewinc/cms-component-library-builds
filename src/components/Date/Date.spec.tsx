import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DateComponent, { DateStyleVariants } from './DateComponent';

expect.extend(toHaveNoViolations);

describe('Date', () => {
	it('should apply the variant prop', () => {
		const variants = Object.keys(
			DateStyleVariants,
		) as (keyof typeof DateStyleVariants)[];

		render(
			<>
				{variants.map((variant) => (
					<DateComponent
						variant={variant}
						date={new Date().toISOString()}
						data-testid={variant}
						key={variant}
					/>
				))}
			</>,
		);

		variants.forEach((variant) => {
			const svDate = screen.getByTestId(variant);
			expect(svDate).toHaveClass(DateStyleVariants[variant]);
		});
	});

	it('should set format time correctly', () => {
		const format = 'MMM d, yyyy';
		const date = new Date('2023-02-01T21:00:41.525Z');
		const id = 'format-test';

		render(
			<DateComponent
				date={date.toISOString()}
				format={format}
				data-testid={id}
			/>,
		);
		expect(screen.getByText('Feb 1, 2023')).toBeInTheDocument();
	});

	it('should set the dateTime attribute correctly', () => {
		const date = '2023-02-01T21:00:41.525Z';
		const id = 'attrv-test';
		render(
			<DateComponent
				date={date}
				data-testid={id}
			/>,
		);
		const svDate = screen.getByTestId(id);
		expect(svDate).toHaveAttribute('dateTime', '2023-02-01');
	});

	it('should not have any testable a11y violations', async () => {
		const date = '2023-02-01T21:00:41.525Z';
		const { container } = render(<DateComponent date={date} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
