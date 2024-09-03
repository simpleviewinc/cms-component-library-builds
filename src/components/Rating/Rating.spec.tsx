/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Rating, { RatingProps } from './Rating';

expect.extend(toHaveNoViolations);

describe('Rating', () => {
	it('renders a Rating component with five icons', () => {
		render(
			<Rating
				rating={1}
				data-testid='test-rating'
			/>,
		);
		const ratingComp = screen.getByTestId('test-rating');
		const ratingCompIcons = screen
			.getByTestId('test-rating')
			.querySelectorAll('.rating-icon');
		expect(ratingComp).toBeInTheDocument();
		expect(ratingCompIcons.length).toBe(5);
	});

	it('should apply the ratingType prop', () => {
		const variants: Array<RatingProps['ratingType']> = [
			'tripAdvisor',
			'viator',
			'custom',
		];
		render(
			<>
				{variants.map((variant) => (
					<Rating
						rating={1}
						ratingType={variant}
						data-testid={variant}
						key={variant}
					/>
				))}
			</>,
		);

		variants.forEach(
			(variant: Partial<RatingProps['ratingType']>) => {
				const ratingComp = screen.getByTestId(
					variant as string,
				);
				expect(ratingComp).toHaveClass(variant as string);
			},
		);
	});

	it('should apply the colorVariant prop', () => {
		const variants: Array<RatingProps['colorVariant']> = [
			'black',
			'white',
		];

		render(
			<>
				{variants.map((variant) => (
					<Rating
						rating={1}
						colorVariant={variant}
						data-testid={variant}
						key={variant}
					/>
				))}
			</>,
		);

		variants.forEach(
			(variant: Partial<RatingProps['colorVariant']>) => {
				const ratingComp = screen.getByTestId(
					variant as string,
				);
				expect(ratingComp).toHaveClass(variant as string);
			},
		);
	});

	it('should render a custom leading image when ratingType is "custom"', () => {
		render(
			<Rating
				rating={4}
				ratingType='custom'
				customLeadingImage={
					<img
						src='custom-image.jpg'
						alt='Custom Alt Tag'
					/>
				}
			/>,
		);
		const customImageElement =
			screen.getByAltText('Custom Alt Tag');
		expect(customImageElement).toBeInTheDocument();
	});

	it('should not render a custom leading image when ratingType is not "custom"', () => {
		render(
			<>
				<Rating
					rating={4}
					ratingType='tripAdvisor'
					customLeadingImage={
						<img
							src='custom-image.jpg'
							alt='Custom Alt Tag'
						/>
					}
				/>
				<Rating
					rating={4}
					ratingType='viator'
					customLeadingImage={
						<img
							src='custom-image.jpg'
							alt='Custom Alt Tag'
						/>
					}
				/>
			</>,
		);
		const customImageElement =
			screen.queryAllByAltText('Custom Alt Tag');
		customImageElement.forEach((el) => {
			expect(el).not.toBeInTheDocument();
		});
	});

	it('should render the totalRating when provided and ratingType is "custom" or "viator"', () => {
		const totalRatingCount = 10052;
		render(
			<>
				<Rating
					rating={4}
					ratingType='custom'
					totalRatings={totalRatingCount}
					data-testid='test-rating-custom'
				/>
				<Rating
					rating={4}
					ratingType='viator'
					totalRatings={totalRatingCount}
					data-testid='test-rating-viator'
				/>
			</>,
		);
		const customRatingElement = screen
			.getByTestId('test-rating-custom')
			.querySelector('.total-ratings');
		const viatorRatingElement = screen
			.getByTestId('test-rating-viator')
			.querySelector('.total-ratings');

		expect(customRatingElement).toHaveTextContent(
			`${totalRatingCount.toLocaleString()}`,
		);
		expect(viatorRatingElement).toHaveTextContent(
			`${totalRatingCount.toLocaleString()}`,
		);
	});

	it('should not render the totalRating when provided and ratingType is "tripAdvisor"', () => {
		const totalRatingCount = 10052;
		render(
			<Rating
				rating={4}
				ratingType='tripAdvisor'
				totalRatings={totalRatingCount}
				data-testid='test-rating-ta'
			/>,
		);
		const taRatingElement = screen
			.getByTestId('test-rating-ta')
			.querySelector('.total-ratings');
		expect(taRatingElement).not.toBeInTheDocument();
	});

	it('should render stars when "viator" or "custom" is "star"', () => {
		render(
			<>
				<Rating
					rating={4}
					ratingType='custom'
					customIconShape='star'
					data-testid='test-rating-custom'
				/>
				<Rating
					rating={4}
					ratingType='viator'
					data-testid='test-rating-viator'
				/>
			</>,
		);
		const customRatingElement = screen
			.getByTestId('test-rating-custom')
			.querySelectorAll('.rating-icon svg');
		const viatorRatingElement = screen
			.getByTestId('test-rating-viator')
			.querySelectorAll('.rating-icon svg');

		customRatingElement.forEach((el) => {
			expect(el).toHaveAttribute('data-icon', 'star');
		});
		viatorRatingElement.forEach((el) => {
			expect(el).toHaveAttribute('data-icon', 'star');
		});
	});

	it('should render circles when "tripAdvisor" or "custom" is "circle"', () => {
		render(
			<>
				<Rating
					rating={4}
					ratingType='custom'
					customIconShape='circle'
					data-testid='test-rating-custom'
				/>
				<Rating
					rating={4}
					ratingType='tripAdvisor'
					data-testid='test-rating-ta'
				/>
			</>,
		);
		const customRatingElement = screen
			.getByTestId('test-rating-custom')
			.querySelectorAll('.rating-icon svg');
		const taRatingElement = screen
			.getByTestId('test-rating-ta')
			.querySelectorAll('.rating-icon svg');

		customRatingElement.forEach((el) => {
			expect(el).toHaveAttribute('data-icon', 'circle');
		});
		taRatingElement.forEach((el) => {
			expect(el).toHaveAttribute('data-icon', 'circle');
		});
	});

	it('should render the correct number of solid, half, and empty icons', () => {
		render(
			<Rating
				rating={2.5}
				ratingType='tripAdvisor'
				data-testid='test-rating'
			/>,
		);
		const ratingElement = screen
			.getByTestId('test-rating')
			.querySelectorAll('.rating-icon svg');
		expect(ratingElement.length).toBe(5);

		expect(ratingElement[0]).toHaveAttribute('data-icon', 'circle'); // filled in
		expect(ratingElement[1]).toHaveAttribute('data-icon', 'circle'); // filled in
		expect(ratingElement[2]).toHaveAttribute(
			'data-icon',
			'circle-half-stroke',
		); // half filled
		expect(ratingElement[3]).toHaveAttribute('data-icon', 'circle'); // empty
		expect(ratingElement[4]).toHaveAttribute('data-icon', 'circle'); // empty

		expect(ratingElement[0]).toHaveAttribute('data-prefix', 'fas'); // filled in - solid
		expect(ratingElement[1]).toHaveAttribute('data-prefix', 'fas'); // filled in -solid
		expect(ratingElement[2]).toHaveAttribute('data-prefix', 'far'); // half filled - regular
		expect(ratingElement[3]).toHaveAttribute('data-prefix', 'far'); // empty - regular
		expect(ratingElement[4]).toHaveAttribute('data-prefix', 'far'); // empty - regular
	});

	it('should render one full icon when "rating" is set to 0.5 and "ratingType" is set to "tripAdvisor"', () => {
		render(
			<Rating
				rating={0.5}
				ratingType='tripAdvisor'
				data-testid='test-rating'
			/>,
		);
		const ratingElement = screen
			.getByTestId('test-rating')
			.querySelectorAll('.rating-icon svg');

		expect(ratingElement.length).toBe(5);

		expect(ratingElement[0]).toHaveAttribute('data-icon', 'circle'); // filled in
		expect(ratingElement[1]).toHaveAttribute('data-icon', 'circle'); // empty
		expect(ratingElement[2]).toHaveAttribute('data-icon', 'circle'); // empty
		expect(ratingElement[3]).toHaveAttribute('data-icon', 'circle'); // empty
		expect(ratingElement[4]).toHaveAttribute('data-icon', 'circle'); // empty

		expect(ratingElement[0]).toHaveAttribute('data-prefix', 'fas'); // filled in - solid
		expect(ratingElement[1]).toHaveAttribute('data-prefix', 'far'); // empty - regular
		expect(ratingElement[2]).toHaveAttribute('data-prefix', 'far'); // empty - regular
		expect(ratingElement[3]).toHaveAttribute('data-prefix', 'far'); // empty - regular
		expect(ratingElement[4]).toHaveAttribute('data-prefix', 'far'); // empty - regular
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Rating
				rating={5}
				data-testid='test-rating'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
