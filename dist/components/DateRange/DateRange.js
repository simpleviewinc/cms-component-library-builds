import React from 'react';
import { getClasses } from '../../lib/componentLib';
import DateComponent from '../Date';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DateRange.module.css';
/**
 * A component to quickly display the range between two dates with a consistent format
 */
const DateRange = ({ className = '', startDate, startDatePrefix = 'Starting', endDate, endDatePrefix = 'Ending', format = 'MMM d, yyyy', separator = '-', ref, ...props }) => {
    let children;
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
        children = (React.createElement(React.Fragment, null,
            React.createElement("span", { className: 'date-prefix' }, endDatePrefix),
            React.createElement(DateComponent, { date: endDate, format: format, variant: 'inherit' })));
    }
    // if we only have the startDate that's all we should render
    if (!endDate && startDate) {
        children = (React.createElement(React.Fragment, null,
            React.createElement("span", { className: 'date-prefix' }, startDatePrefix),
            React.createElement(DateComponent, { date: startDate, format: format, variant: 'inherit' })));
    }
    if (startDate && endDate) {
        children = (React.createElement(React.Fragment, null,
            React.createElement(DateComponent, { date: startDate, format: format, variant: 'inherit' }),
            separator === '-' && (React.createElement("span", { className: 'sr-only' }, "through")),
            React.createElement("span", { className: 'separator' }, separator),
            React.createElement(DateComponent, { date: endDate, format: format, variant: 'inherit' })));
    }
    // if we have both a startDate and endDate, then render a range
    return (React.createElement(ErrorBoundary, { name: 'DateRange' },
        React.createElement("span", { ref: ref, className: classes, ...props }, children)));
};
export default DateRange;
