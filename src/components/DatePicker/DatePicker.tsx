import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './DatePicker.module.css';
import Calendar, { CalendarProps } from './lib/Calendar';
import DateInput from './lib/DateInput';

const weekdays = [
	'Sunday',
	'Monday',
	'Tuesday',
	'Wednesday',
	'Thursday',
	'Friday',
	'Saturday',
] as const;

export type DatePickerProps = {
	/**
	 * The size of the DatePicker
	 */
	size?: 'sm' | 'lg';
	/**
	 * The first day of the week
	 */
	firstDayOfWeek?:
		| 'Sunday'
		| 'Monday'
		| 'Tuesday'
		| 'Wednesday'
		| 'Thursday'
		| 'Friday'
		| 'Saturday';
	/**
	 * The default time portion of the ISO 8601 date string. Overrides the time portion of all dates
	 */
	defaultTime?: string;
	/**
	 * React state setter for the start date
	 */
	startDate?: string;
	/**
	 * React state setter for the start date
	 */
	setStartDate?: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	/**
	 * The current end date. Should be an ISO 8601 string.
	 */
	endDate?: string;
	/**
	 * React state setter for the end date
	 */
	setEndDate?: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	hideDateInputBoxes?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The DatePicker component allows users to pick a date or range of dates.
 */
const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(
	function DatePicker(
		{
			size = 'sm',
			startDate: startDateArg,
			setStartDate: setStartDateArg,
			endDate: endDateArg,
			setEndDate: setEndDateArg,
			defaultTime,
			firstDayOfWeek = 'Monday',
			hideDateInputBoxes = false,
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'date-picker',
				size,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		// Fallback state for start and end dates if they aren't provided
		const [fallbackStartDate, setFallbackStartDate] =
			React.useState<string | undefined>(startDateArg);
		const [fallbackEndDate, setFallbackEndDate] = React.useState<
			string | undefined
		>(endDateArg);
		const startDate: string | undefined = setStartDateArg
			? startDateArg
			: fallbackStartDate;
		const setStartDate = setStartDateArg || setFallbackStartDate;
		const endDate: string | undefined = setEndDateArg
			? endDateArg
			: fallbackEndDate;
		const setEndDate = setEndDateArg || setFallbackEndDate;

		const startDateInputID = React.useId();
		const endDateInputID = React.useId();

		React.useEffect(() => {
			if (startDate && endDate && startDate > endDate) {
				const tmp = endDate;
				const debounce = setTimeout(() => {
					setEndDate(startDate);
					setStartDate(tmp);
				}, 1000);

				return () => clearTimeout(debounce);
			}

			return () => {};
		}, [startDate, endDate, setStartDate, setEndDate]);

		return (
			<ErrorBoundary name='DatePicker'>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					{hideDateInputBoxes === false && (
						<div className={styles['text-inputs']}>
							<DateInput
								id={startDateInputID}
								size={size}
								label='Date or Range Start Date'
								name='start_date'
								date={startDate}
								setDate={setStartDate}
								defaultTime={defaultTime}
							/>
							-
							<DateInput
								id={endDateInputID}
								size={size}
								label='Range End Date'
								name='end_date'
								date={endDate}
								setDate={setEndDate}
								defaultTime={defaultTime}
							/>
						</div>
					)}
					<Calendar
						size={size}
						startDate={startDate}
						setStartDate={setStartDate}
						endDate={endDate}
						setEndDate={setEndDate}
						defaultTime={defaultTime}
						firstDayOfWeek={
							weekdays.indexOf(
								firstDayOfWeek,
							) as CalendarProps['firstDayOfWeek']
						}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default DatePicker;
