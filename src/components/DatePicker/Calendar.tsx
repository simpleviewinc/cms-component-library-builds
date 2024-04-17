import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Calendar.module.css';
import DateButton from './DateButton';
import Icon from '../Icon';
import {
	getOrValidateLocale,
	useCalendar,
	useFollowLastChangedDate,
	useHandleDateSelection,
	useKeyboardEvents,
	useWeekdayNames,
} from './lib';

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
	 * Locale name, this affects formatting of dates/weekday/month names and languages. Defaults to browser locale.
	 */
	locale?: string;
	/**
	 * First day of the week to display on the calendar. (`0` = Sunday, `1` = Monday, etc.)
	 */
	firstDayOfWeek?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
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
			setStartDate,
			endDate,
			setEndDate,
			className = '',
			locale: localeArg,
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
		const locale = getOrValidateLocale(localeArg);

		// The month we're currently displaying in the calendar
		const calDateInit = new Date(
			startDate || new Date().toISOString().split('T')[0],
		);
		const calDateInitStr = new Date(
			calDateInit.getFullYear(),
			calDateInit.getMonth(),
			1,
		)
			.toISOString()
			.split('T')[0];
		const [calendarDate, setCalendarDate] = React.useState(
			new Date(`${calDateInitStr}T00:00:00`),
		);

		// Update the displayed month/year when the start or end date changes
		useFollowLastChangedDate({
			startDate,
			endDate,
			calendarDate,
			setCalendarDate,
		});

		// We never change the time, get it once and keep it.
		// We are using UTC internally for consistency, then
		// convert back to local time before displaying.
		const startDateTime = React.useCallback(() => {
			return startDate?.split('T')?.[1] || defaultTime;
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);
		const endDateTime = React.useCallback(() => {
			return endDate?.split('T')?.[1] || defaultTime;
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);

		// Get the names of the days of the week
		const weekdayNames = useWeekdayNames(locale);

		// Assemble the calendar
		const { monthAndYearLabel, rows } = useCalendar({
			locale,
			calendarDate,
			firstDayOfWeek,
			startDate,
			endDate,
			startDateTime,
			endDateTime,
		});

		const [screenReaderMonthYear, setScreenReaderMonthYear] = React.useState(monthAndYearLabel);
		const [screenReaderDate, setScreenReaderDate] = React.useState(startDate && `${startDate}`);

		React.useEffect(()=> {
			setScreenReaderMonthYear(monthAndYearLabel);
		}, [monthAndYearLabel]);

		React.useEffect(()=> {
			if (startDate && !endDate) {
				setScreenReaderDate(`${new Date(`${startDate}`).toISOString().split('T')[0]} selected`);
			} else if (startDate && endDate) {
				setScreenReaderDate(`${new Date(`${startDate}`).toISOString().split('T')[0]} through ${new Date(`${startDate}`).toISOString().split('T')[0]} selected`);
			} else {
				setScreenReaderDate(``);
			}
		}, [startDate, endDate]);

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

		// Accessibility/Keyboard handlers
		const calendarRef = React.useRef<HTMLDivElement>(null);
		const { focusedDate, setFocusedDate } = useKeyboardEvents({
			calendarRef,
			calendarDate,
			setCalendarDate,
		});

		// Date selection
		const handleClick = useHandleDateSelection({
			startDate,
			endDate,
			setStartDate,
			setEndDate,
			startDateTime,
			endDateTime,
			setFocusedDate,
		});

		return (
			<ErrorBoundary name='Calendar'>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					<header className={styles.header}>
						<span
							className='sr-only'
							aria-live='polite'
							aria-relevant='all'
						>
							Current Month: {screenReaderMonthYear}
						</span>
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
						<span id={calendarLabelID} aria-hidden>
							{monthAndYearLabel}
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
					<span
							className='sr-only'
							aria-live='polite'
							aria-relevant='all'
						>
							{screenReaderDate}
						</span>
					<div
						className={styles.grid}
						role='grid'
						aria-colcount={7}
						aria-multiselectable
						aria-labelledby={calendarLabelID}
						ref={calendarRef}
					>
						<div
							role='row'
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
								role='row'
								// OK to use index in key because each row is
								// guaranteed to be the same given the same calendarDate
								// (month/year) being shown.
								// eslint-disable-next-line react/no-array-index-key
								key={`${calendarDate.toISOString()}-${rowIdx}`}
							>
								{row.map((day, colIdx) => (
									<DateButton
										data-date={
											day.disabled
												? undefined
												: day.date
										}
										aria-colindex={colIdx + 1}
										size={size}
										key={day.date}
										dayOfMonth={day.dayOfMonth}
										disabled={day.disabled}
										role='gridcell'
										tabIndex={
											!day.disabled &&
											focusedDate === day.date
												? undefined
												: -1
										}
										active={day.isActive}
										selected={day.isSelected}
										aria-disabled={day.disabled}
										aria-selected={day.disabled ? undefined : day.isSelected}
										rangePosition={
											day.rangePosition
										}
										onClick={() =>
											handleClick(day.date)
										}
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
