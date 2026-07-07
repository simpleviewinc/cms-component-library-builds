import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout from '../layout/LEOSlideLayout';
import DateComponent from '../../Date';
import { WrapLink } from '../../Link';
import { Text } from '../../Text';
import LEOSlideTicketsFooter from '../LEOSlideTicketsFooter/LEOSlideTicketsFooter';
import styles from '../LEOSlide.module.css';
const EventSlide = ({ nextDate, venue, category, tickets, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'leo-slide-event',
            'event',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const contentLeft = nextDate && (React.createElement(DateComponent, { className: styles['date-sticker-left'], variant: 'stickerVertical', sizeVariant: 'lg', date: nextDate }));
    const stickerContent = nextDate && (React.createElement(DateComponent, { className: styles['date-sticker'], variant: 'sticker', date: nextDate }));
    const venueText = venue && (React.createElement(Text, { variant: 'textSm', weight: 'medium' }, venue.title));
    return (React.createElement(LEOSlideLayout, { className: classes, favoritesKey: 'event', contentLeft: contentLeft, stickerContent: stickerContent, ...otherProps },
        venueText &&
            (venue.url ? (React.createElement(WrapLink, { className: styles.location, link: {
                    url: venue.url,
                } }, venueText)) : (venueText)),
        category && (React.createElement(Text, { className: styles.category, variant: 'textSm', weight: 'medium' }, category.title)),
        tickets && React.createElement(LEOSlideTicketsFooter, { ...tickets })));
};
export default EventSlide;
