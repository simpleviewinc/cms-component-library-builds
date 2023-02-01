import React, { forwardRef } from 'react';
import { format as formatDate, formatISO } from 'date-fns';

import { getClasses } from '../../lib/componentLib';
import styles from './Date.module.css';
import { SVComponentWithChildren } from '../../types/shared';

export enum DateStyleVariants {
	mini = 'date-mini',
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
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * A handy Date component to format times
 */
const SVDate = forwardRef<HTMLElement, DateProps>(function SVDate({
	date,
	format = 'MMM d, yyyy',
	variant = 'inherit',
	className = '',
	...extraProps
}) {
	const dateString: string = formatDate(date, format);
	const variantClass = DateStyleVariants[variant];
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

	const isMini =
		DateStyleVariants[variant] === DateStyleVariants.mini;
	const dateTimeFormat = formatISO(date, { representation: 'date' });

	// Conditionally render that tag
	const Tag: React.ElementType = isMini ? 'span' : 'time';

	return (
		<Tag
			// classes and extraProps only for the span tag
			className={isMini ? classes : undefined}
			{...(isMini ? extraProps : {})}
			// datetime only for time tag
			dateTime={!isMini ? dateTimeFormat : undefined}
		>
			{isMini && (
				<>
					<time
						className={dateMonth}
						dateTime={dateTimeFormat}
					>
						{formatDate(date, 'MMM')}
					</time>
					<time
						className={dateDay}
						dateTime={dateTimeFormat}
					>
						{formatDate(date, 'd')}
					</time>
				</>
			)}
			{!isMini && dateString}
		</Tag>
	);
});

export default SVDate;
