import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import styles from '../Cover.module.css';
import DateComponent from '../../Date';
const EventCover = ({ heading = 2, className = '', favoritesKey = 'event', venue, nextDate, category, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['cover-event', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, sticker: nextDate && (React.createElement(DateComponent, { className: styles['date-box'], variant: 'sticker', sizeVariant: 'sm', date: nextDate })), favoritesKey: favoritesKey, ...otherProps, className: classes },
        venue && (React.createElement(WrapLink, { link: venue.url ? { url: venue.url } : undefined },
            React.createElement(Text, { className: styles.venue, variant: 'textXs', weight: 'medium' }, venue.title))),
        category && (React.createElement(Text, { className: styles.cat, as: 'p', variant: 'textXs', weight: 'medium' }, category.title))));
};
export default EventCover;
