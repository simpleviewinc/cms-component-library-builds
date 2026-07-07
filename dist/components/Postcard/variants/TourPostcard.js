import React from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Icon from '../../Icon';
import PostcardLayout from '../layout/PostcardLayout';
import styles from './TourPostcard.module.css';
const TourPostcard = ({ heading = 2, className = '', favoritesKey = 'listing', category, region, duration, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'tour',
            'postcard-tour',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(PostcardLayout, { ref: ref, className: classes, heading: heading, favoritesKey: favoritesKey, ...otherProps },
        React.createElement("div", { className: styles['text-content'] },
            category && (React.createElement(Text, { variant: 'textSm', weight: 'medium', className: styles.subcat }, category.title)),
            region && (React.createElement(Text, { variant: 'textSm', weight: 'medium', className: styles.region }, region.title)),
            duration && (React.createElement(Text, { className: styles['time-range'], variant: 'textSm', weight: 'medium', as: 'div' },
                React.createElement(Icon, { def: faClock, iconSize: 'sm' }),
                React.createElement("span", null, duration))))));
};
export default TourPostcard;
