import { render, screen } from '@testing-library/react';
import React from 'react';

import SVDate, { DateStyleVariants } from './Date';

describe('Date', () => {
	it('should apply the variant prop', () => {
		const variants = Object.keys(
			DateStyleVariants,
		) as (keyof typeof DateStyleVariants)[];

		render(
			<>
				{variants.map((variant) => (
					<SVDate
						variant={variant}
						date={new Date()}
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
			<SVDate
				date={date}
				format={format}
				data-testid={id}
			/>,
		);
		expect(screen.getByText('Feb 1, 2023')).toBeInTheDocument();
	});

	it('should set the dateTime attribute correctly', () => {
		const date = new Date('2023-02-01T21:00:41.525Z');
		const id = 'attrv-test';
		render(
			<SVDate
				date={date}
				data-testid={id}
			/>,
		);
		const svDate = screen.getByTestId(id);
		expect(svDate).toHaveAttribute('dateTime', '2023-02-01');
	});
});
