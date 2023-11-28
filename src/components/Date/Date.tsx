import React, { forwardRef } from 'react';
import { format as formatDate, formatISO } from 'date-fns';

import { getClasses } from '../../lib/componentLib';
import styles from './Date.module.css';
import { SVComponentWithChildren } from '../../types/shared';
import ErrorBoundary from '../ErrorBoundary';

export enum DateStyleVariants {
	sticker = 'date-sticker',
	inherit = 'date-inherit',
}

export type DateProps = {
	/**
	 * Sets the date
	 */
	date: Date;
	/**
	 * Sets the format of the date
	 */
	format?: string;
	/**
	 * Sets the formatting of the date, is ignored when variant set to "mini"
	 */
	variant?: keyof typeof DateStyleVariants;
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLTimeElement>;

/**
 * A handy Date component to format times
 */
const SVDate = forwardRef<HTMLTimeElement, DateProps>(function SVDate(
	{
		date,
		format = 'MMM d, yyyy',
		variant = 'inherit',
		className = '',
		...extraProps
	},
	ref,
) {
	const dateString: string = formatDate(date, format);
	const variantClass = DateStyleVariants[variant];
	const isMini =
		DateStyleVariants[variant] === DateStyleVariants.sticker;

	const classes = getClasses({
		classes: ['date', variantClass, ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const [dateMonth, dateDay] = ['date-month', 'date-day'].map(
		(elem) => {
			return getClasses({
				classes: [elem],
				cssModules: [styles],
			});
		},
	);

	const dateTimeFormat = formatISO(date, { representation: 'date' });

	return (
		<ErrorBoundary name='Date'>
			<span className='sr-only'>
				{isMini
					? `Date: ${formatDate(date, 'MMMM d, yyyy')}`
					: formatDate(date, 'MMMM d, yyyy')}{' '}
			</span>
			<time
				ref={ref}
				className={classes}
				dateTime={dateTimeFormat}
				aria-hidden
				{...extraProps}
			>
				{isMini ? (
					<>
						<span className={dateMonth}>
							{formatDate(date, 'MMM')}
						</span>
						<span className={dateDay}>
							{formatDate(date, 'd')}
						</span>
					</>
				) : (
					dateString
				)}
			</time>
		</ErrorBoundary>
	);
});

export default SVDate;
