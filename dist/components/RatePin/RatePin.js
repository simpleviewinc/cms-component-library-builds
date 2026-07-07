import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import styles from './RatePin.module.css';
/**
 * The Map Rates Pin is intended to be used within the map component for booking listings.
 */
const RatePin = ({ className = '', rate, prefix = '$', suffix, ref, ...args }) => {
    const classes = getClasses({
        classes: ['rate-pin', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    if (typeof rate !== 'number' || rate < 0) {
        if (typeof process !== 'undefined' &&
            process.env.NODE_ENV !== 'production') {
            // eslint-disable-next-line no-console
            console.warn('The rate pin requires a valid and positive number value.');
        }
        return React.createElement("div", null);
    }
    let displayRate;
    if (suffix !== undefined && suffix !== '') {
        displayRate = `${rate}${suffix}`;
    }
    else if (prefix === '') {
        displayRate = `$${rate}`;
    }
    else {
        displayRate = `${prefix}${rate}`;
    }
    return (React.createElement(ErrorBoundary, { name: 'RatePin' },
        React.createElement("div", { className: styles['rate-pin-wrapper'] },
            React.createElement("div", { ref: ref, className: classes, ...args },
                React.createElement("span", { className: styles.rate }, `${displayRate}`)))));
};
export default RatePin;
