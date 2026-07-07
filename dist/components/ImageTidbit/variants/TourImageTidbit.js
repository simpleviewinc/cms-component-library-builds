import React from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import Icon from '../../Icon';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
const TourImageTidbit = ({ heading = 2, className = '', favoritesKey = 'listing', region, duration, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['tour', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, ref: ref, favoritesKey: favoritesKey, ...otherProps },
        region && (React.createElement(Text, { className: `${styles['meta-text']} ${styles.region}`, variant: 'textMd', weight: 'medium' }, region.title)),
        duration && (React.createElement("span", { className: `${styles['meta-text']} ${styles['icon-text']} ${styles['time-range']}` },
            React.createElement(Icon, { def: faClock, className: styles['time-range-icon'], iconSize: 'sm', widthType: 'inherit' }),
            React.createElement(Text, { as: 'span', variant: 'textSm', weight: 'medium' }, duration)))));
};
export default TourImageTidbit;
