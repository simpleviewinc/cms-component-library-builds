import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import styles from './DateRange.module.css';
import DateComponent from '../Date';
import ErrorBoundary from '../ErrorBoundary';

export type DateRangeProps = {
	/**
	 * Sets the start date. Should be an ISO 8601 formatted date string.
	 */
	startDate?: string;
	/**
	 * Sets the prefix for the start date; only shows if there isn't an end date
	 */
	startDatePrefix?: string;
	/**
	 * Sets the end date. Should be an ISO 8601 formatted date string.
	 */
	endDate?: string;
	/**
	 * Sets the prefix for the end date; only shows if there isn't a start date
	 */
	endDatePrefix?: string;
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
			startDatePrefix = 'Starting',
			endDate,
			endDatePrefix = 'Ending',
			format = 'MMM d, yyyy',
			separator = '-',
			...props
		},
		ref,
	) {
		let children: React.ReactNode;
		const classes = getClasses({
			classes: ['date-range', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		// if we don't have either a startDate or endDate, then render nothing
		if (!startDate && !endDate) {
			// TODO: Determine method for handling no start or end date scenario
			// console.warn('DateRange: No start or end date provided');
			return null;
		}

		// if we only have the endDate that's all we should render
		if (!startDate && endDate) {
			children = (
				<>
					<span className='date-prefix'>{endDatePrefix}</span>
					<DateComponent
						date={endDate}
						format={format}
						variant='inherit'
					/>
				</>
			);
		}

		// if we only have the startDate that's all we should render
		if (!endDate && startDate) {
			children = (
				<>
					<span className='date-prefix'>
						{startDatePrefix}
					</span>
					<DateComponent
						date={startDate}
						format={format}
						variant='inherit'
					/>
				</>
			);
		}

		if (startDate && endDate) {
			children = (
				<>
					<DateComponent
						date={startDate}
						format={format}
						variant='inherit'
					/>
					{separator === '-' && (
						<span className='sr-only'>through</span>
					)}
					<span className='separator'>{separator}</span>
					<DateComponent
						date={endDate}
						format={format}
						variant='inherit'
					/>
				</>
			);
		}

		// if we have both a startDate and endDate, then render a range
		return (
			<ErrorBoundary name='DateRange'>
				<span
					ref={ref}
					className={classes}
					{...props}
				>
					{children}
				</span>
			</ErrorBoundary>
		);
	},
);
export default DateRange;
