import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate from './CardLayoutTemplate';
import { WrapLink } from '../../Link';
import DateComponent from '../../Date';
import styles from '../Card.module.css';
const EventCard = ({ nextDate, category, venue, favoritesKey = 'event', heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['card-event', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CardLayoutTemplate, { ref: ref, heading: heading, sticker: nextDate && (React.createElement(DateComponent, { className: styles['date-box'], variant: 'sticker', date: nextDate })), favoritesKey: favoritesKey, ...otherProps, className: classes },
        !!venue && (React.createElement(WrapLink, { className: styles['venue-wrapper'], link: venue.url ? { url: venue.url } : undefined },
            React.createElement(Text, { className: styles.venue, variant: 'textXs', weight: 'medium' }, venue.title))),
        !!category && (React.createElement(Text, { className: styles.cat, variant: 'textXs', weight: 'medium' }, category.title))));
};
export default EventCard;
