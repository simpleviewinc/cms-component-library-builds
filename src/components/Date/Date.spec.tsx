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
			const text = screen.getByTestId(variant);
			expect(text).toHaveClass(DateStyleVariants[variant]);
		});
	});
});
