import React, { forwardRef } from 'react';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from './ActiveSlideIndicator.module.css';
import ErrorBoundary from '../../ErrorBoundary';

export type ActiveSlideIndicatorProps = {
	/**
	 * Sets the visual size of the indicator dots.
	 */
	size?: 'small' | 'large';
	/**
	 * Sets the current active slide using a zero based index. The first slide is 0.
	 */
	activeSlide: number;
	/**
	 * Sets the total number of dots.
	 */
	totalSlides: number;

} & SVComponent;

/**
 * The slide indicator component is intended to visually display a slide position and is not navigation.
 */
const ActiveSlideIndicator = forwardRef<HTMLDivElement, ActiveSlideIndicatorProps>(
	function ActiveSlideIndicator(
		{
			className = '',
			size = 'small',
			activeSlide,
			totalSlides,
			...props
		},
		forwardedRef,
	) {
		let activeSlideNum = activeSlide;

		// Throw an error if activeSlide is out of bounds
		if (activeSlide < 0) {
			// eslint-disable-next-line no-console
			console.warn(
				'ActiveSlide: Active slide cannot be a negative number. ActiveSlide will be set to 0 instead.',
			);
			activeSlideNum = 0;
		}
		if (activeSlide >= totalSlides) {
			// eslint-disable-next-line no-console
			console.warn(
				`ActiveSlide: Active slide cannot be a number greater than the total slide count. ActiveSlide will be set to ${totalSlides - 1}`,
			);
			activeSlideNum = totalSlides - 1;
		}

		const classes = getClasses({
			classes: [
				'slide-indicator',
				size,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const renderDots = () => {
			const dots = [];
			const start =
				activeSlideNum >= totalSlides - 2
				? Math.max(0, activeSlideNum - (5 - (totalSlides - activeSlideNum)))
				: Math.max(0, activeSlideNum - 2);
			const end = Math.min(totalSlides - 1, start + 4);

			for (let i = start; i <= end; i++) {
				dots.push(
					<span
						key={i}
						className={`${styles.dot} ${i === activeSlideNum && styles.active }`}
					/>
				);
			}
			return dots;
		};

		return (
			<ErrorBoundary name='ActiveSlideIndicator'>
				<div
					ref={forwardedRef}
					className={classes}
					{...props}
				>
					{renderDots()}
				</div>
			</ErrorBoundary>
		);
	},
);

export default ActiveSlideIndicator;