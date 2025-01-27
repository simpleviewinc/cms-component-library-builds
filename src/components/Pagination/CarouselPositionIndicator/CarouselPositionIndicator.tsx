import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from './CarouselPositionIndicator.module.css';

export type CarouselPositionIndicatorProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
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
 *
 * CSS Variables:
 *
 * - `--carousel-position-indicator-transition-params`: The transition parameters for the indicator (e.g. `200ms ease 0s`)
 * - `--carousel-position-indicator-background-color-base`: The base color for the indicator
 * - `--carousel-position-indicator-background-transparency`: The transparency for the indicator (opposite to opacity)
 * - `--carousel-position-indicator-background-color`: The final color for the indicator (ignores transparency)
 * - `--carousel-position-indicator-width`: The width of the indicator (defaults to `100%`)
 * - `--carousel-position-indicator-height`: The height of the indicator
 * - `--carousel-position-indicator-border-radius`: The border radius of the indicator
 * - `--carousel-position-indicator-thumb-color`: The color of the indicator thumb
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
	const classes = getClasses({
		classes: [
			'carousel-position-indicator',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const ariaLabel = otherProps?.['aria-label'];
	const sanitizedArgs = { ...otherProps };
	delete sanitizedArgs.role;
	delete sanitizedArgs['aria-label'];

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
				role='figure'
				aria-live='polite'
				aria-relevant='all'
				aria-atomic
				aria-label={
					ariaLabel || `Page ${page} of ${totalPages}`
				}
				{...sanitizedArgs}
			>
				<span
					className={`thumb ${styles.thumb}`}
					style={
						{
							'--thumb-width': `${100 / totalPages}%`,
							'--thumb-offset': `${(page - 1) * 100}%`,
						} as React.CSSProperties
					}
				/>
			</div>
		</ErrorBoundary>
	);
});

export default CarouselPositionIndicator;
