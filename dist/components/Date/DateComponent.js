import React from 'react';
import { format as formatDate, formatISO } from 'date-fns';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Date.module.css';
export var DateStyleVariants;
(function (DateStyleVariants) {
    DateStyleVariants["sticker"] = "date-sticker";
    DateStyleVariants["stickerVertical"] = "date-sticker-vertical";
    DateStyleVariants["stickerHorizontal"] = "date-sticker-horizontal";
    DateStyleVariants["inherit"] = "date-inherit";
})(DateStyleVariants || (DateStyleVariants = {}));
/**
 * The `DateComponent` allows dates to be visualized in a number of styles and formats. The parent container should have `overflow: clip` css set to ensure that the `border-radius` is inherited.
 */
const DateComponent = ({ date: dateString, format = 'MMM d, yyyy', variant = 'inherit', sizeVariant = 'sm', className = '', ref, ...extraProps }) => {
    const variantClass = DateStyleVariants[variant];
    let size = sizeVariant;
    let isValidFormat = true;
    try {
        formatDate(new Date(), format);
    }
    catch (err) {
        isValidFormat = false;
    }
    let isValidDate = true;
    try {
        formatISO(new Date(dateString));
    }
    catch (err) {
        isValidDate = false;
    }
    if (process.env.NODE_ENV !== 'production') {
        if (variant === 'stickerVertical' &&
            (sizeVariant === 'md' || sizeVariant === 'xs')) {
            /* eslint-disable-next-line no-console */
            console.warn(`Date component: This variant does not support the sizeVariant ${sizeVariant}. The sizeVariant will be set to 'sm' instead.`);
            size = 'sm';
        }
        if (variant === 'stickerHorizontal' && sizeVariant === 'lg') {
            /* eslint-disable-next-line no-console */
            console.warn(`Date component: This variant does not support the sizeVariant 'lg'. The sizeVariant will be set to 'md' instead.`);
            size = 'md';
        }
        if (variant === 'stickerHorizontal' && sizeVariant === 'xs') {
            /* eslint-disable-next-line no-console */
            console.warn(`Date component: This variant does not support the sizeVariant 'xs'. The sizeVariant will be set to 'sm' instead.`);
            size = 'sm';
        }
        if (!isValidFormat && !!format) {
            /* eslint-disable-next-line no-console */
            console.error(`Date component: The date format "${format}" is not valid.`);
        }
        if (!isValidDate) {
            /* eslint-disable-next-line no-console */
            console.error(`Date component: The date "${dateString}" is not a valid ISO 8601 date.`);
        }
    }
    if (!isValidDate) {
        return null;
    }
    const date = new Date(dateString);
    const isMini = variant === 'sticker' ||
        variant === 'stickerVertical' ||
        variant === 'stickerHorizontal';
    const classes = getClasses({
        classes: [
            'date',
            variantClass,
            size,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const dateTimeFormat = formatISO(date, {
        representation: 'date',
    });
    return (React.createElement(ErrorBoundary, { name: 'Date', propagate: isMini ? 'self' : 'parent', fallback: isMini ? React.createElement("span", null) : null },
        React.createElement("span", { className: 'sr-only' },
            isMini
                ? `Date: ${formatDate(date, 'MMMM d, yyyy')}`
                : formatDate(date, 'MMMM d, yyyy'),
            ' '),
        React.createElement("time", { ref: ref, className: classes, dateTime: dateTimeFormat, "aria-hidden": true, ...extraProps }, isMini ? (React.createElement(React.Fragment, null,
            React.createElement("span", { className: styles['date-month'] }, formatDate(date, 'MMM')),
            variant === 'stickerHorizontal' ? (React.createElement("span", { className: styles.space, style: { whiteSpace: 'pre' }, "aria-hidden": true }, ' ')) : (''),
            React.createElement("span", { className: styles['date-day'] }, formatDate(date, 'd')))) : (formatDate(date, isValidFormat ? format : 'MMM d, yyyy')))));
};
export default DateComponent;
