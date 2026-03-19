import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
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
} & SVComponentWithRef;

/**
 * The Map Rates Pin is intended to be used within the map component for booking listings.
 */
const RatePin = ({
	className = '',
	rate,
	prefix = '$',
	suffix,
	ref,
	...args
}: RatePinProps) => {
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
			<div className={styles['rate-pin-wrapper']}>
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
};
export default RatePin;
