import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Calendar from './lib/Calendar';
import DateInput from './lib/DateInput';
import styles from './DatePicker.module.css';
const weekdays = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
];
/**
 * The DatePicker component allows users to pick a date or range of dates.
 */
const DatePicker = ({ size = 'sm', startDate: startDateArg, setStartDate: setStartDateArg, endDate: endDateArg, setEndDate: setEndDateArg, defaultTime, firstDayOfWeek = 'Monday', hideDateInputBoxes = false, className = '', ref, ...args }) => {
    const classes = getClasses({
        classes: ['date-picker', size, ...className.trim().split(' ')],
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
        return () => { };
    }, [startDate, endDate, setStartDate, setEndDate]);
    return (React.createElement(ErrorBoundary, { name: 'DatePicker' },
        React.createElement("div", { ref: ref, className: classes, ...args },
            hideDateInputBoxes === false && (React.createElement("div", { className: styles['text-inputs'] },
                React.createElement(DateInput, { id: startDateInputID, size: size, label: 'Date or Range Start Date', name: 'start_date', date: startDate, setDate: setStartDate, defaultTime: defaultTime }),
                "-",
                React.createElement(DateInput, { id: endDateInputID, size: size, label: 'Range End Date', name: 'end_date', date: endDate, setDate: setEndDate, defaultTime: defaultTime }))),
            React.createElement(Calendar, { size: size, startDate: startDate, setStartDate: setStartDate, endDate: endDate, setEndDate: setEndDate, defaultTime: defaultTime, firstDayOfWeek: weekdays.indexOf(firstDayOfWeek) }))));
};
export default DatePicker;
