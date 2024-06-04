import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { Text } from '../Text';
import TextStyleVariants, {
	TextWeightVariants,
} from '../Text/TextStyleVariants';
import styles from './PriceScale.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type PriceRatingType = 1 | 2 | 3 | 4 | 5;

export type PriceScaleProps = {
	/**
	 * Sets the price level on a scale of 5
	 */
	level: PriceRatingType;
	/**
	 * Sets the money sign. Default is "$".
	 */
	sign?: string;
	/**
	 * Sets the visual size of the text.
	 */
	variant?: keyof typeof TextStyleVariants;
	/**
	 * Sets the visual size of the text.
	 */
	weight?: keyof typeof TextWeightVariants;
} & SVComponent &
	React.HTMLAttributes<HTMLSpanElement>;

/**
 * The PriceScale component returns a simple `<span>` tag with five money signs in a row. The specified level determines how many signs are fully opaque.
 */
const PriceScale = forwardRef<HTMLSpanElement, PriceScaleProps>(
	function PriceScale(
		{
			level,
			sign = '$',
			variant = 'textSm',
			weight = 'medium',
			className = '',
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['price-scale', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const guid = Date.now();
		let iterator = 0;

		const screenReaderText = `Price range: ${level} out of 5 ${sign}`;
		return (
			<ErrorBoundary name='PriceScale'>
				<Text
					as='span'
					className={classes}
					variant={variant}
					weight={weight}
					ref={ref}
					aria-label={screenReaderText}
					{...props}
				>
					<span className={styles['screen-reader']}>
						{screenReaderText}
					</span>
					{[...new Array(level)].map((_) => {
						iterator++;
						return (
							<span
								key={`${guid}-${iterator}`}
								className={styles['sign-full']}
								aria-hidden='true'
							>
								{sign}
							</span>
						);
					})}
					{[...new Array(5 - level)].map((_) => {
						iterator++;

						return (
							<span
								key={`${guid}-${iterator}`}
								className={styles['sign-empty']}
								aria-hidden='true'
							>
								{sign}
							</span>
						);
					})}
				</Text>
			</ErrorBoundary>
		);
	},
);

export default PriceScale;
