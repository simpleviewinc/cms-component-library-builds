import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './RatePin.module.css';

export type RatePinProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	rate: number;
	/**
	 * Aria label attribute for screen readers
	 */
	prefix: string;
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * This is a map rates pin to be used a google map
 * It takes in a rate prop as a number, and prefix prop for the currency prefix.
 */
const RatePin = forwardRef<HTMLDivElement, RatePinProps>(
	function RatePin({ className = '', rate, ...args }, ref) {
		const classes = getClasses({
			classes: ['rate-pin', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		// const ariaLabel = args?.['aria-label'];
		const sanitizedArgs = { ...args };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='RatePin'>
				<article className={styles.wrapper}>
					<div
						ref={ref}
						className={classes}
						{...sanitizedArgs}
					>
						{`$${rate}`}
					</div>
				</article>
			</ErrorBoundary>
		);
	},
);

export default RatePin;
