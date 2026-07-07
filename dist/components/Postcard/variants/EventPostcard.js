import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import PostcardLayout from '../layout/PostcardLayout';
import { Text } from '../../Text';
import DateComponent from '../../Date';
import { WrapLink } from '../../Link';
import styles from './EventPostcard.module.css';
const EventPostcard = ({ heading, className = '', favoritesKey = 'event', category, venue, nextDate, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'event',
            'postcard-event',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(PostcardLayout, { ref: ref, className: classes, heading: heading, contentLeft: nextDate && (React.createElement(DateComponent, { className: styles['date-sticker'], variant: 'stickerVertical', sizeVariant: 'sm', date: nextDate })), favoritesKey: favoritesKey, ...otherProps },
        React.createElement("div", { className: styles['text-content'] },
            venue && (React.createElement(WrapLink, { className: styles['venue-wrapper'], link: venue.url ? { url: venue.url } : undefined },
                React.createElement(Text, { variant: 'textSm', weight: 'medium', className: styles.venue }, venue.title))),
            category && (React.createElement(Text, { variant: 'textSm', weight: 'medium', className: styles.subcat }, category.title)))));
};
export default EventPostcard;
