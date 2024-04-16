import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Calendar.module.css';
import DateButton, { DateButtonProps } from './DateButton';
import Icon from '../Icon';

type CalendarDay = {
	dayOfMonth: string | number;
	disabled: boolean;
	date: string;
};

type CalendarRowDay = {
	isActive: boolean;
	isSelected: boolean;
	rangePosition: DateButtonProps['rangePosition'];
} & CalendarDay;

export type CalendarProps = {
	/**
	 * The size of the calendar
	 */
	size: 'sm' | 'lg';
	/**
	 * The current start date. Should be an ISO 8601 string.
	 */
	startDate?: string | undefined;
	/**
	 * React state setter for the start date
	 */
	setStartDate: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	/**
	 * The current end date. Should be an ISO 8601 string.
	 */
	endDate?: string | undefined;
	/**
	 * React state setter for the end date
	 */
	setEndDate: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	/**
	 * Locale name, this affects formatting of dates and month names
	 */
	locale?: string;
	/**
	 * First day of the week to display on the calendar. (`0` = Sunday, `1` = Monday, etc.)
	 */
	firstDayOfWeek?: number;
	/**
	 * The default time portion of the ISO 8601 date string. Used if no default dates are provided.
	 */
	defaultTime?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Calendar component displays a calendar of date buttons.
 */
const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
	function Calendar(
		{
			size = 'sm',
			startDate,
			setStartDate = (_date: string | undefined) => {},
			endDate,
			setEndDate = (_date: string | undefined) => {},
			className = '',
			locale: localeArg = 'en-US',
			firstDayOfWeek = 1,
			defaultTime = new Date().toISOString().split('T')[1],
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['calendar', size, ...className.trim().split(' ')],
			cssModules: [styles],
		});

		// Used for labelling year/month
		const calendarLabelID = React.useId();

		// Check locale
		let locale = 'en-US';
		try {
			new Date().toLocaleString(localeArg);
			locale = localeArg;
		} catch (_e) {
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(`Calendar: Invalid locale: ${localeArg}`);
			}
		}

		// The month we're currently displaying in the calendar
		const [calendarDate, setCalendarDate] = React.useState(
			startDate ? new Date(startDate) : new Date(),
		);

		// Update the displayed month/year when the start or end date changes
		const prevStartDate = React.useRef(startDate);
		const prevEndDate = React.useRef(endDate);
		React.useEffect(() => {
			if (
				prevStartDate.current === startDate &&
				prevEndDate.current === endDate
			) {
				return;
			}

			let newCalendarDate = new Date(startDate || endDate || '');

			if (!!startDate && prevStartDate.current !== startDate) {
				newCalendarDate = new Date(startDate);
			} else if (!!endDate && prevEndDate.current !== endDate) {
				newCalendarDate = new Date(endDate);
			}

			if (
				newCalendarDate.getMonth() !==
					calendarDate.getMonth() ||
				newCalendarDate.getFullYear() !==
					calendarDate.getFullYear()
			) {
				setCalendarDate(newCalendarDate);
			}

			prevStartDate.current = startDate;
			prevEndDate.current = endDate;
		}, [startDate, endDate, calendarDate]);

		// We never change the time, get it once and keep it
		const startDateTime = React.useCallback(() => {
			return startDate?.split('T')?.[1] || defaultTime;
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);
		const endDateTime = React.useCallback(() => {
			return endDate?.split('T')?.[1] || defaultTime;
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);

		// Get the short names of the days of the week
		const [weekdayNames, setWeekdayNames] = React.useState<
			{ short: string; long: string }[]
		>([]);
		React.useEffect(() => {
			setWeekdayNames(
				Array.from(Array(7).keys()).map((i) => {
					return {
						short: new Date(
							Date.UTC(2017, 0, 2 + i),
						).toLocaleString(locale, { weekday: 'short' }),
						long: new Date(
							Date.UTC(2017, 0, 2 + i),
						).toLocaleString(locale, { weekday: 'long' }),
					};
				}),
			);
		}, [locale]);

		// The month and year we're currently displaying in the calendar
		const [month, setMonth] = React.useState<string>('');
		const [year, setYear] = React.useState<string>('');
		// All days in the calendar
		const [days, setDays] = React.useState<CalendarDay[]>([]);

		// Calculates the days to display in the calendar
		React.useEffect(() => {
			setMonth(
				calendarDate.toLocaleString(locale, {
					month: 'long',
				}),
			);
			setYear(
				calendarDate.toLocaleString(locale, {
					year: 'numeric',
				}),
			);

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
				const date = `${prevMonthDate.getFullYear()}-${String(
					prevMonthDate.getMonth() + 1,
				).padStart(2, '0')}-${String(
					daysInPreviousMonth - i + 1,
				).padStart(2, '0')}T${startDateTime()}`;

				newDays.push({
					dayOfMonth: new Date(date).toLocaleString(locale, {
						day: 'numeric',
					}),
					disabled: true,
					date: date.split('T')[0],
				});
			}

			// Add the days in the current month
			for (let i = 1; i <= daysInMonth; i++) {
				const date = `${calendarDate.getFullYear()}-${String(
					calendarDate.getMonth() + 1,
				).padStart(2, '0')}-${String(i).padStart(
					2,
					'0',
				)}T${startDateTime()}`;

				newDays.push({
					dayOfMonth: new Date(date).toLocaleString(locale, {
						day: 'numeric',
					}),
					disabled: false,
					date: date.split('T')[0],
				});
			}

			// Add the days in the next month
			const nextMonthDate = new Date(calendarDate);
			nextMonthDate.setMonth(nextMonthDate.getMonth() + 1);
			for (let i = 1; i <= nextMonthDaysCount; i++) {
				const date = `${nextMonthDate.getFullYear()}-${String(
					nextMonthDate.getMonth() + 1,
				).padStart(2, '0')}-${String(i).padStart(
					2,
					'0',
				)}T${startDateTime()}`;

				newDays.push({
					dayOfMonth: new Date(date).toLocaleString(locale, {
						day: 'numeric',
					}),
					disabled: true,
					date: date.split('T')[0],
				});
			}

			setDays(newDays);
		}, [
			calendarDate,
			firstDayOfWeek,
			locale,
			weekdayNames,
			startDateTime,
			endDateTime,
		]);

		// Split calendar days into rows
		const [rows, setRows] = React.useState<CalendarRowDay[][]>([]);
		React.useEffect(() => {
			const newRows: CalendarRowDay[][] = [];
			for (let rowIdx = 0; rowIdx < days.length; rowIdx += 7) {
				const row: CalendarRowDay[] = [];
				for (let colIdx = 0; colIdx < 7; colIdx++) {
					const day = days[rowIdx + colIdx] as CalendarRowDay;
					day.isActive = false;
					day.isSelected = false;
					day.rangePosition = 'middle';

					if (startDate || endDate) {
						day.isActive =
							startDate?.split('T')?.[0] === day.date ||
							endDate?.split('T')?.[0] === day.date;
					}

					if (startDate && endDate) {
						day.isSelected =
							new Date(
								`${day.date}T${startDateTime()}`,
							) >= new Date(startDate) &&
							new Date(`${day.date}T${endDateTime()}`) <=
								new Date(endDate);
					}

					if (colIdx === 0) {
						day.rangePosition = 'leading-edge';
					} else if (colIdx === 6) {
						day.rangePosition = 'trailing-edge';
					}

					if (startDate?.split('T')?.[0] === day.date) {
						if (
							colIdx === 0 ||
							colIdx === 6 ||
							endDate?.split('T')?.[0] === day.date
						) {
							day.rangePosition = 'disabled';
						} else {
							day.rangePosition = 'leading-edge';
						}
					}
					if (endDate?.split('T')?.[0] === day.date) {
						if (
							colIdx === 0 ||
							colIdx === 6 ||
							startDate?.split('T')?.[0] === day.date
						) {
							day.rangePosition = 'disabled';
						} else {
							day.rangePosition = 'trailing-edge';
						}
					}

					row.push(day);
				}
				newRows.push(row);
			}
			setRows(newRows);
		}, [days, startDate, endDate, startDateTime, endDateTime]);

		// Calendar navigation
		function prevMonth() {
			setCalendarDate(
				new Date(
					calendarDate.getFullYear(),
					calendarDate.getMonth() - 1,
				),
			);
		}
		function nextMonth() {
			setCalendarDate(
				new Date(
					calendarDate.getFullYear(),
					calendarDate.getMonth() + 1,
				),
			);
		}

		// Date selection
		function handleClick(date: string) {
			if (startDate && !endDate) {
				if (
					new Date(`${date}T${endDateTime()}`) <
					new Date(startDate)
				) {
					setEndDate(
						`${startDate.split('T')[0]}T${endDateTime()}`,
					);
					setStartDate(`${date}T${startDateTime()}`);
				} else {
					setEndDate(`${date}T${endDateTime()}`);
				}
			} else {
				setStartDate(`${date}T${startDateTime()}`);
				setEndDate(undefined);
			}
		}

		return (
			<ErrorBoundary name='Calendar'>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					<header className={styles.header}>
						<button
							onClick={prevMonth}
							aria-label='Previous month'
						>
							<Icon
								iconSize='md'
								name='angle-left'
								widthType='fixed'
							/>
						</button>
						<span id={calendarLabelID}>
							<span className='sr-only'>
								Current Month:{' '}
							</span>
							{month} {year}
						</span>
						<button
							onClick={nextMonth}
							aria-label='Next month'
						>
							<Icon
								iconSize='md'
								name='angle-right'
								widthType='fixed'
							/>
						</button>
					</header>
					<div
						className={styles.grid}
						role='grid'
						aria-labelledby={calendarLabelID}
					>
						<div
							className={`${styles.row} ${styles['row-head']}`}
						>
							{weekdayNames
								.slice(firstDayOfWeek)
								.map((day) => (
									<span
										role='columnheader'
										className={styles.cell}
										key={day.short}
										aria-label={day.long}
									>
										{day.short}
									</span>
								))}
							{weekdayNames
								.slice(0, firstDayOfWeek)
								.map((day) => (
									<span
										role='columnheader'
										className={styles.cell}
										key={day.short}
										aria-label={day.long}
									>
										{day.short}
									</span>
								))}
						</div>
						{rows.map((row, rowIdx) => (
							<div
								className={styles.row}
								aria-rowindex={rowIdx + 1}
								// OK to use index in key because each row is
								// guaranteed to be the same given the same calendarDate
								// (month/year) being shown.
								// eslint-disable-next-line react/no-array-index-key
								key={`${calendarDate.toISOString()}-${rowIdx}`}
							>
								{row.map((day, colIdx) => (
									<DateButton
										aria-colindex={colIdx + 1}
										size={size}
										key={day.date}
										dayOfMonth={day.dayOfMonth}
										disabled={day.disabled}
										role={
											day.disabled
												? undefined
												: 'gridcell'
										}
										tabIndex={
											day.disabled
												? undefined
												: -1
										}
										active={day.isActive}
										selected={day.isSelected}
										rangePosition={
											day.rangePosition
										}
										onClick={() =>
											handleClick(day.date)
										}
										aria-label={new Date(
											`${
												day.date
											}T${startDateTime()}`,
										).toLocaleDateString(locale, {
											year: 'numeric',
											month: 'long',
											day: 'numeric',
										})}
									/>
								))}
							</div>
						))}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default Calendar;
