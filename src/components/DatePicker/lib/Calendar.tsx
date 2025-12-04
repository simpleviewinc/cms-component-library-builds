import React, { forwardRef } from 'react';
import {
	faAngleLeft,
	faAngleRight,
} from '@fortawesome/pro-solid-svg-icons';

import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from './Calendar.module.css';
import DateButton from './DateButton';
import Icon from '../../Icon';
import {
	getOrValidateLocale,
	useCalendar,
	useCalendarA11yLabels,
	useCalendarMonthNav,
	useFollowLastChangedDate,
	useHandleDateSelection,
	useKeyboardEvents,
	useWeekdayNames,
} from '.';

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
	setStartDate?: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	/**
	 * The current end date. Should be an ISO 8601 string.
	 */
	endDate?: string | undefined;
	/**
	 * React state setter for the end date
	 */
	setEndDate?: React.Dispatch<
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
	 * The default time portion of the ISO 8601 date string. Overrides the time portion of all dates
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
			startDate: startDateArg,
			setStartDate: setStartDateArg,
			endDate: endDateArg,
			setEndDate: setEndDateArg,
			className = '',
			locale: localeArg,
			firstDayOfWeek = 1,
			defaultTime,
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['calendar', size, ...className.trim().split(' ')],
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

		// Used for labelling year/month
		const calendarLabelID = React.useId();

		// Check locale
		const locale = getOrValidateLocale(localeArg);

		// The month we're currently displaying in the calendar
		const calDateInit = new Date(
			`${
				startDate?.split('T')?.[0] ||
				new Date().toISOString().split('T')[0]
			}T00:00:00`,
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
			if (defaultTime) {
				try {
					// eslint-disable-next-line no-new
					new Date(
						`${
							calendarDate.toISOString().split('T')[0]
						}T${defaultTime}`,
					).toISOString();
					return defaultTime;
				} catch (_e) {
					if (
						typeof process !== 'undefined' &&
						process.env?.NODE_ENV !== 'production'
					) {
						// eslint-disable-next-line no-console
						console.warn(
							`DatePicker: Calendar: Invalid defaultTime: ${defaultTime}`,
						);
					}
				}
			}
			return (
				startDate?.split('T')?.[1] ||
				new Date().toISOString().split('T')[1]
			);
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, [defaultTime]);
		const endDateTime = React.useCallback(() => {
			if (defaultTime) {
				try {
					// eslint-disable-next-line no-new
					new Date(
						`${
							calendarDate.toISOString().split('T')[0]
						}T${defaultTime}`,
					).toISOString();
					return defaultTime;
				} catch (_e) {
					if (
						typeof process !== 'undefined' &&
						process.env?.NODE_ENV !== 'production'
					) {
						// eslint-disable-next-line no-console
						console.warn(
							`DatePicker: Calendar: Invalid defaultTime: ${defaultTime}`,
						);
					}
				}
			}
			return (
				endDate?.split('T')?.[1] ||
				new Date().toISOString().split('T')[1]
			);
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, [defaultTime]);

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

		// Keyboard navigation
		const calendarRef = React.useRef<HTMLDivElement>(null);
		const { focusedDate, setFocusedDate } = useKeyboardEvents({
			calendarRef,
			calendarDate,
			setCalendarDate,
			startDate,
			endDate,
		});

		// Calendar navigation
		const { toPrevMonth, toNextMonth } = useCalendarMonthNav({
			calendarDate,
			setCalendarDate,
			setFocusedDate,
		});

		// Selected dates message for screen readers
		const { screenReaderDate } = useCalendarA11yLabels({
			startDate,
			endDate,
			locale,
		});

		// Date selection
		const handleClick = useHandleDateSelection({
			startDate,
			endDate,
			setStartDate,
			setEndDate,
			startDateTime,
			endDateTime,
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
							Current Month: {monthAndYearLabel}
						</span>
						<button
							onClick={toPrevMonth}
							aria-label='Previous month'
						>
							<Icon
								def={faAngleLeft}
								iconSize='md'
								name='angle-left'
								widthType='fixed'
							/>
						</button>
						<span
							id={calendarLabelID}
							aria-hidden
						>
							{monthAndYearLabel}
						</span>
						<button
							onClick={toNextMonth}
							aria-label='Next month'
						>
							<Icon
								def={faAngleRight}
								iconSize='md'
								widthType='fixed'
							/>
						</button>
					</header>
					<span
						className='sr-only'
						aria-live='polite'
						aria-relevant='all'
						data-testid='calendar-sr-selected-dates'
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
							className={styles.rowgroup}
							role='rowgroup'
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
						</div>
						<div
							className={styles.rowgroup}
							role='rowgroup'
						>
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
											aria-selected={
												day.disabled
													? undefined
													: day.isSelected ||
													  day.isActive
											}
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
				</div>
			</ErrorBoundary>
		);
	},
);

export default Calendar;
