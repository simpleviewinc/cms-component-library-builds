import React, { forwardRef, useId } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './CarouselPositionIndicator.module.css';

export type CarouselPositionIndicatorProps = {
	/**
	 * Current page
	 */
	page?: number;
	/**
	 * Total number of pages
	 */
	totalPages?: number;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The CarouselPositionIndicator component is a simple indicator component that displays the current page and the total number of pages in a carousel.
 */
const CarouselPositionIndicator = forwardRef<
	HTMLDivElement,
	CarouselPositionIndicatorProps
>(function CarouselPositionIndicator(
	{
		page: pageArg = 1,
		totalPages = 0,
		className = '',
		...otherProps
	},
	ref,
) {
	const id = `carousel-position-indicator-${useId()}`;

	const classes = getClasses({
		classes: [
			'carousel-position-indicator',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	if (
		!totalPages ||
		totalPages <= 0 ||
		Number.isNaN(parseInt(String(totalPages), 10))
	) {
		if (
			typeof process !== 'undefined' &&
			process.env.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`CarouselPositionIndicator: totalPages must be a number greater than 0, got "${totalPages}", component will not render`,
			);
		}
		return null;
	}

	let page = pageArg;

	if (page <= 0 || Number.isNaN(parseInt(String(page), 10))) {
		if (
			typeof process !== 'undefined' &&
			process.env.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`CarouselPositionIndicator: page must be a number greater than 0, got "${pageArg}", using "1" instead`,
			);
		}
		page = 1;
	}

	if (page > totalPages) {
		if (
			typeof process !== 'undefined' &&
			process.env.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`CarouselPositionIndicator: page must be less than or equal to "totalPages", got "${pageArg}", using "${totalPages}" instead`,
			);
		}
		page = totalPages;
	}

	return (
		<ErrorBoundary name='CarouselPositionIndicator'>
			<div
				ref={ref}
				className={classes}
				aria-label={`Page ${page} of ${totalPages}`}
				{...otherProps}
			>
				{[...Array(totalPages).keys()].map((_, index) => (
					<span
						// This is a static element and will never change order
						// eslint-disable-next-line react/no-array-index-key
						key={`${id}-${index}`}
						aria-hidden='true'
						className={`indicator-bar ${
							styles['indicator-bar']
						}${
							page === index + 1
								? ` active ${styles.active}`
								: ''
						}`}
					/>
				))}
			</div>
		</ErrorBoundary>
	);
});

export default CarouselPositionIndicator;
