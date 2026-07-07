import React from 'react';
import { faAngleLeft, faAngleRight, } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import styles from './Calendar.module.css';
import DateButton from './DateButton';
import Icon from '../../Icon';
import { getOrValidateLocale, useCalendar, useCalendarA11yLabels, useCalendarMonthNav, useFollowLastChangedDate, useHandleDateSelection, useKeyboardEvents, useWeekdayNames, } from '.';
/**
 * The Calendar component displays a calendar of date buttons.
 */
const Calendar = ({ size = 'sm', startDate: startDateArg, setStartDate: setStartDateArg, endDate: endDateArg, setEndDate: setEndDateArg, className = '', locale: localeArg, firstDayOfWeek = 1, defaultTime, ref, ...args }) => {
    var _a;
    const classes = getClasses({
        classes: ['calendar', size, ...className.trim().split(' ')],
        cssModules: [styles],
    });
    // Fallback state for start and end dates if they aren't provided
    const [fallbackStartDate, setFallbackStartDate] = React.useState(startDateArg);
    const [fallbackEndDate, setFallbackEndDate] = React.useState(endDateArg);
    const startDate = setStartDateArg
        ? startDateArg
        : fallbackStartDate;
    const setStartDate = setStartDateArg || setFallbackStartDate;
    const endDate = setEndDateArg
        ? endDateArg
        : fallbackEndDate;
    const setEndDate = setEndDateArg || setFallbackEndDate;
    // Used for labelling year/month
    const calendarLabelID = React.useId();
    // Check locale
    const locale = getOrValidateLocale(localeArg);
    // The month we're currently displaying in the calendar
    const calDateInit = new Date(`${((_a = startDate === null || startDate === void 0 ? void 0 : startDate.split('T')) === null || _a === void 0 ? void 0 : _a[0]) ||
        new Date().toISOString().split('T')[0]}T00:00:00`);
    const calDateInitStr = new Date(calDateInit.getFullYear(), calDateInit.getMonth(), 1)
        .toISOString()
        .split('T')[0];
    const [calendarDate, setCalendarDate] = React.useState(new Date(`${calDateInitStr}T00:00:00`));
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
        var _a, _b;
        if (defaultTime) {
            try {
                // eslint-disable-next-line no-new
                new Date(`${calendarDate.toISOString().split('T')[0]}T${defaultTime}`).toISOString();
                return defaultTime;
            }
            catch (_e) {
                if (typeof process !== 'undefined' &&
                    ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
                    // eslint-disable-next-line no-console
                    console.warn(`DatePicker: Calendar: Invalid defaultTime: ${defaultTime}`);
                }
            }
        }
        return (((_b = startDate === null || startDate === void 0 ? void 0 : startDate.split('T')) === null || _b === void 0 ? void 0 : _b[1]) ||
            new Date().toISOString().split('T')[1]);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [defaultTime]);
    const endDateTime = React.useCallback(() => {
        var _a, _b;
        if (defaultTime) {
            try {
                // eslint-disable-next-line no-new
                new Date(`${calendarDate.toISOString().split('T')[0]}T${defaultTime}`).toISOString();
                return defaultTime;
            }
            catch (_e) {
                if (typeof process !== 'undefined' &&
                    ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
                    // eslint-disable-next-line no-console
                    console.warn(`DatePicker: Calendar: Invalid defaultTime: ${defaultTime}`);
                }
            }
        }
        return (((_b = endDate === null || endDate === void 0 ? void 0 : endDate.split('T')) === null || _b === void 0 ? void 0 : _b[1]) ||
            new Date().toISOString().split('T')[1]);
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
    const calendarRef = React.useRef(null);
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
    return (React.createElement(ErrorBoundary, { name: 'Calendar' },
        React.createElement("div", { ref: ref, className: classes, ...args },
            React.createElement("header", { className: styles.header },
                React.createElement("span", { className: 'sr-only', "aria-live": 'polite', "aria-relevant": 'all' },
                    "Current Month: ",
                    monthAndYearLabel),
                React.createElement("button", { onClick: toPrevMonth, "aria-label": 'Previous month' },
                    React.createElement(Icon, { def: faAngleLeft, iconSize: 'md', name: 'angle-left', widthType: 'fixed' })),
                React.createElement("span", { id: calendarLabelID, "aria-hidden": true }, monthAndYearLabel),
                React.createElement("button", { onClick: toNextMonth, "aria-label": 'Next month' },
                    React.createElement(Icon, { def: faAngleRight, iconSize: 'md', widthType: 'fixed' }))),
            React.createElement("span", { className: 'sr-only', "aria-live": 'polite', "aria-relevant": 'all', "data-testid": 'calendar-sr-selected-dates' }, screenReaderDate),
            React.createElement("div", { className: styles.grid, role: 'grid', "aria-colcount": 7, "aria-multiselectable": true, "aria-labelledby": calendarLabelID, ref: calendarRef },
                React.createElement("div", { className: styles.rowgroup, role: 'rowgroup' },
                    React.createElement("div", { role: 'row', className: `${styles.row} ${styles['row-head']}` },
                        weekdayNames
                            .slice(firstDayOfWeek)
                            .map((day) => (React.createElement("span", { role: 'columnheader', className: styles.cell, key: day.short, "aria-label": day.long }, day.short))),
                        weekdayNames
                            .slice(0, firstDayOfWeek)
                            .map((day) => (React.createElement("span", { role: 'columnheader', className: styles.cell, key: day.short, "aria-label": day.long }, day.short))))),
                React.createElement("div", { className: styles.rowgroup, role: 'rowgroup' }, rows.map((row, rowIdx) => (React.createElement("div", { className: styles.row, "aria-rowindex": rowIdx + 1, role: 'row', 
                    // OK to use index in key because each row is
                    // guaranteed to be the same given the same calendarDate
                    // (month/year) being shown.
                    // eslint-disable-next-line react/no-array-index-key
                    key: `${calendarDate.toISOString()}-${rowIdx}` }, row.map((day, colIdx) => (React.createElement(DateButton, { "data-date": day.disabled
                        ? undefined
                        : day.date, "aria-colindex": colIdx + 1, size: size, key: day.date, dayOfMonth: day.dayOfMonth, disabled: day.disabled, role: 'gridcell', tabIndex: !day.disabled &&
                        focusedDate === day.date
                        ? undefined
                        : -1, active: day.isActive, selected: day.isSelected, "aria-disabled": day.disabled, "aria-selected": day.disabled
                        ? undefined
                        : day.isSelected ||
                            day.isActive, rangePosition: day.rangePosition, onClick: () => handleClick(day.date) })))))))))));
};
export default Calendar;
