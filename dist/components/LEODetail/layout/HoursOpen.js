import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import styles from '../LEODetail.module.css';
const HoursOpen = ({ hoursOfOperation, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['hours-open', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Hours Open' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement("div", { className: styles.days }, (hoursOfOperation === null || hoursOfOperation === void 0 ? void 0 : hoursOfOperation.length) > 0 &&
                hoursOfOperation.map((days) => (React.createElement("span", { key: days.days, className: styles.day }, days.days)))),
            React.createElement("div", { className: styles.hours }, (hoursOfOperation === null || hoursOfOperation === void 0 ? void 0 : hoursOfOperation.length) > 0 &&
                hoursOfOperation.map((days) => (React.createElement("span", { key: `${days.days} - ${days.hours}`, className: styles.hours }, days.hours)))))));
};
export default HoursOpen;
