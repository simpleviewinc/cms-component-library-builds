import React from 'react';
import TidbitLayoutTemplate from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import DateRange from '../../DateRange';
import { WrapLink } from '../../Link';
import styles from '../Tidbit.module.css';
const EventTidbit = ({ heading = 2, className = '', startDate, endDate, venue, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['event', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(TidbitLayoutTemplate, { className: classes, heading: heading, metaTextTitle: (startDate || endDate) && (React.createElement("div", { className: styles['tidbit-meta'] },
            React.createElement(DateRange, { startDate: startDate, endDate: endDate }))), metaTextBody: venue &&
            (venue.url ? (React.createElement(WrapLink, { link: { url: venue.url }, className: styles.venue }, venue.title)) : (venue.title)), ref: ref, ...otherProps }));
};
export default EventTidbit;
