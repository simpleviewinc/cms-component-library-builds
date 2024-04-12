import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Calendar.module.css';
import { data } from 'cheerio/lib/api/attributes';
import DateButton from './DateButton';

type CalendarDay = {
	dayOfMonth: number;
	disabled: boolean;
	date: string;
};

export type CalendarProps = {
	/**
	 * The size of the calendar
	 */
	size: 'sm' | 'lg';
	/**
	 * The current start date. Should be an ISO 8601 string.
	 */
	startDate: string | undefined;
	/**
	 * React state setter for the start date
	 */
	setStartDate: React.Dispatch<React.SetStateAction<string>>;
	/**
	 * The current end date. Should be an ISO 8601 string.
	 */
	endDate: string | undefined;
	/**
	 * React state setter for the end date
	 */
	setEndDate: React.Dispatch<React.SetStateAction<string>>;
	/**
	 * Locale name, this affects formatting of dates and month names
	 */
	locale?: string;
	/**
	 * First day of the week to display on the calendar. (`0` = Sunday, `1` = Monday, etc.)
	 */
	firstDayOfWeek?: number;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Calendar component displays a calendar of date buttons.
 */
const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
	function Calendar(
		{
			size = 'sm',
			startDate = new Date().toISOString(),
			setStartDate = (_date: string) => {},
			endDate = new Date().toISOString(),
			setEndDate = (_date: string) => {},
			className = '',
			locale = 'en-US',
			firstDayOfWeek = 1,
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['calendar', size, ...className.trim().split(' ')],
			cssModules: [styles],
		});

		// The month we're currently displaying in the calendar
		const [calendarDate, setCalendarDate] = React.useState(
			new Date(startDate),
		);
		React.useEffect(() => {
			setCalendarDate(new Date(startDate));
		}, [startDate]);

		// We never change the time, get it once and keep it
		const startDateTime = React.useCallback(() => {
			return startDate?.split('T')[1];
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);
		const endDateTime = React.useCallback(() => {
			return endDate?.split('T')[1];
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);

		// Get the short names of the days of the week
		const [weekdayNames, setWeekdayNames] = React.useState<
			string[]
		>([]);
		React.useEffect(() => {
			setWeekdayNames(
				Array.from(Array(7).keys()).map((i) => {
					return new Date(
						Date.UTC(2017, 0, 2 + i),
					).toLocaleString(locale, { weekday: 'short' });
				}),
			);
		}, [locale]);

		// The month and year we're currently displaying in the calendar
		const [month, setMonth] = React.useState<string>('');
		const [year, setYear] = React.useState<number | undefined>(
			undefined,
		);
		// The days in the current month
		const [days, setDays] = React.useState<CalendarDay[]>([]);

		// Calculates the days to display in the calendar
		React.useEffect(() => {
			setMonth(
				calendarDate.toLocaleString(locale, {
					month: 'long',
				}),
			);
			setYear(calendarDate.getFullYear());

			// Number of days in this month
			const daysInMonth = new Date(
				calendarDate.getFullYear(),
				calendarDate.getMonth() + 1,
				0,
			).getDate();

			// Number of days in the previous month
			const daysInPreviousMonth = new Date(
				calendarDate.getFullYear(),
				calendarDate.getMonth(),
				0,
			).getDate();

			// First day of the week in this month
			const firstDayOfMonth = new Date(
				calendarDate.getFullYear(),
				calendarDate.getMonth(),
				1,
			).getDay();

			// Number of days from previous month to show
			let prevMonthDaysCount = 0;
			if (firstDayOfMonth > firstDayOfWeek) {
				prevMonthDaysCount = firstDayOfMonth - firstDayOfWeek;
			} else if (firstDayOfMonth < firstDayOfWeek) {
				prevMonthDaysCount =
					7 - (firstDayOfWeek - firstDayOfMonth);
			}

			// Number of days from next month to show
			const nextMonthDaysCount =
				7 - ((prevMonthDaysCount + daysInMonth) % 7);

			// The days to display
			const newDays: CalendarDay[] = [];

			// Add the days in the previous month
			const prevMonthDate = new Date(calendarDate);
			prevMonthDate.setMonth(prevMonthDate.getMonth() - 1);
			for (let i = prevMonthDaysCount; i > 0; i--) {
				newDays.push({
					dayOfMonth: daysInPreviousMonth - i + 1,
					disabled: true,
					date: `${prevMonthDate.getFullYear()}-${
						prevMonthDate.getMonth() + 1
					}-${daysInPreviousMonth - i + 1}`,
				});
			}

			// Add the days in the current month
			for (let i = 1; i <= daysInMonth; i++) {
				newDays.push({
					dayOfMonth: i,
					disabled: false,
					date: `${calendarDate.getFullYear()}-${
						calendarDate.getMonth() + 1
					}-${i}`,
				});
			}

			// Add the days in the next month
			const nextMonthDate = new Date(calendarDate);
			nextMonthDate.setMonth(nextMonthDate.getMonth() + 1);
			for (let i = 1; i <= nextMonthDaysCount; i++) {
				newDays.push({
					dayOfMonth: i,
					disabled: true,
					date: `${nextMonthDate.getFullYear()}-${
						nextMonthDate.getMonth() + 1
					}-${i}`,
				});
			}

			setDays(newDays);
		}, [calendarDate, firstDayOfWeek, locale, weekdayNames]);

		return (
			<ErrorBoundary name='Calendar'>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					<nav className={styles.nav}>
						<span>
							{month} {year}
						</span>
					</nav>
					<div className={styles.calendar}>
						<div className={styles.legend}>
							{weekdayNames.map((day) => (
								<div key={day}>{day}</div>
							))}
						</div>
						<div className={styles.days}>
							{days.map((day) => (
								<DateButton
									data-date={day.date}
									size={size}
									key={day.date}
									dayOfMonth={day.dayOfMonth}
									disabled={day.disabled}
									active={
										new Date(startDate) ===
											new Date(
												`${
													day.date
												}T${startDateTime()}`,
											) ||
										new Date(endDate) ===
											new Date(
												`${
													day.date
												}T${endDateTime()}`,
											)
									}
									selected={
										new Date(
											`${
												day.date
											}T${startDateTime()}`,
										) > new Date(startDate) &&
										new Date(
											`${
												day.date
											}T${endDateTime()}`,
										) < new Date(endDate)
									}
								/>
							))}
						</div>
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default Calendar;
