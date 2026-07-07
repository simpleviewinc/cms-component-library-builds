import React from 'react';
import { getClasses } from '../../lib/componentLib';
import { WrapLink } from '../Link';
import DateComponent from '../Date/DateComponent';
import { Text } from '../Text';
import LineClamp from '../LineClamp';
import ErrorBoundary from '../ErrorBoundary';
import { injectDangerousHtml } from '../../utils/utils';
import styles from './DateTidbit.module.css';
/**
 * The `DateTidbit` component displays information about a date or event.
 */
const DateTidbit = ({ title, description, link, date, venue, category, heading = 3, className = '', ref, ...args }) => {
    const classes = getClasses({
        classes: ['date-tidbit', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'DateTidbit' },
        React.createElement("article", { ref: ref, className: classes, ...args },
            date && (React.createElement(DateComponent, { date: date, variant: 'sticker', sizeVariant: 'md' })),
            React.createElement("div", { className: styles['text-wrapper'] },
                React.createElement(WrapLink, { link: link, className: styles['title-text'] },
                    React.createElement(Text, { as: `h${heading}`, variant: 'textLg', weight: 'semibold', className: styles.title }, title)),
                venue ? (React.createElement(React.Fragment, null,
                    React.createElement(Text, { variant: 'textSm', weight: 'medium' },
                        React.createElement(WrapLink, { className: `${styles.venue} ${styles['meta-text']}`, link: venue.url
                                ? {
                                    url: venue.url,
                                    target: '_blank',
                                }
                                : undefined }, venue.title)),
                    category && (React.createElement(Text, { className: `${styles.cat} ${styles['meta-text']}`, variant: 'textSm', weight: 'medium' }, category.title)))) : (description && (React.createElement(LineClamp, { maxLine: 2 },
                    React.createElement(Text, { as: 'p', variant: 'bodySm', weight: 'regular', className: styles.description, ...injectDangerousHtml(description) }))))))));
};
export default DateTidbit;
