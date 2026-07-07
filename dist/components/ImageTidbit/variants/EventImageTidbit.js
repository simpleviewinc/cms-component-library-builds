import React from 'react';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import { WrapLink } from '../../Link';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
const EventImageTidbit = ({ heading = 2, className = '', favoritesKey = 'event', category, venue, nextDate, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['event', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, ref: ref, nextDate: nextDate, favoritesKey: favoritesKey, ...otherProps },
        venue && (React.createElement(WrapLink, { className: `${styles['meta-text']} ${styles['venue-wrapper']}`, link: venue.url
                ? {
                    url: venue.url,
                    target: '_blank',
                }
                : undefined },
            React.createElement(Text, { className: `${styles['meta-text']} ${styles.venue}`, variant: 'textSm', weight: 'medium' }, venue.title))),
        !!category && (React.createElement(Text, { className: `${styles['meta-text']} ${styles.cat}`, variant: 'textSm', weight: 'medium' }, category.title))));
};
export default EventImageTidbit;
