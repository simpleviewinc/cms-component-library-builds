import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './RatePin.module.css';

export type RatePinProps = {
	/**
	 * The rate value to display on the pin
	 */
	rate: number;
	/**
	 * The prefix symbol to display before the rate (i.e. `$`)
	 */
	prefix?: string;
	/**
	 * The suffix symbol to display after the rate (i.e. `€`). If a suffix is entered the prefix will not display.
	 */
	suffix?: string;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The Map Rates Pin is intended to be used within the map component for booking listings.
 */
const RatePin = forwardRef<HTMLDivElement, RatePinProps>(
	function RatePin(
		{ className = '', rate, prefix = '$', suffix, ...args },
		ref,
	) {
		const classes = getClasses({
			classes: ['rate-pin', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		if (typeof rate !== 'number' || rate < 0) {
			if (
				typeof process !== 'undefined' &&
				process.env.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					'The rate pin requires a valid and positive number value.',
				);
			}
			return <div />;
		}

		let displayRate: string;
		if (suffix !== undefined && suffix !== '') {
			displayRate = `${rate}${suffix}`;
		} else if (prefix === '') {
			displayRate = `$${rate}`;
		} else {
			displayRate = `${prefix}${rate}`;
		}

		return (
			<ErrorBoundary name='RatePin'>
				<div className={styles.wrapper}>
					<div
						ref={ref}
						className={classes}
						{...args}
					>
						<span className={styles.rate}>
							{`${displayRate}`}
						</span>
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default RatePin;
