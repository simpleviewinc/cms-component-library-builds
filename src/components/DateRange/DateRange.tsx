import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import styles from './DateRange.module.css';
import Date from '../Date';

export type DateRangeProps = {
	/**
	 * Sets the start date
	 */
	startDate: Date | undefined;
	/**
	 * Sets the end date
	 */
	endDate: Date | undefined;
	/**
	 * Sets the format of the date
	 */
	format?: string;
	/**
	 * Sets the separator between the dates
	 */
	separator?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLSpanElement>;

/**
 * A component to quickly display the range between two dates with a consistent format
 */
const DateRange = forwardRef<HTMLSpanElement, DateRangeProps>(
	function DateRange(
		{
			className = '',
			startDate,
			endDate,
			format = 'MMM d, yyyy',
			separator = '-',
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['date-range', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		// if we don't have a startDate we shouldn't render anything
		if (!startDate)
			return (
				<span
					ref={ref}
					className={classes}
					{...props}
				/>
			);

		// if we only have the startDate that's all we should render
		if (!endDate)
			return (
				<span
					ref={ref}
					className={classes}
					{...props}
				>
					<Date
						date={startDate}
						format={format}
						variant='inherit'
					/>
				</span>
			);

		// if we have both a startDate and endDate, then render a range
		return (
			<span
				ref={ref}
				className={classes}
				{...props}
			>
				<Date
					date={startDate}
					format={format}
					variant='inherit'
				/>
				<span className='separator'>{separator}</span>
				<Date
					date={endDate}
					format={format}
					variant='inherit'
				/>
			</span>
		);
	},
);
export default DateRange;
