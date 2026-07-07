import React from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import Icon from '../../Icon';
import styles from '../LEOSlide.module.css';
const TourSlide = ({ region, category, duration, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'leo-slide-tour',
            'tour',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(LEOSlideLayout, { favoritesKey: 'tour', ...otherProps, className: classes },
        region && (React.createElement(Text, { className: styles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, region.title)),
        category && (React.createElement(Text, { className: styles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, category.title)),
        duration && (React.createElement("div", { className: styles['meta-wrapper'] },
            React.createElement(Icon, { def: faClock, iconSize: 'sm', widthType: 'fixed' }),
            React.createElement(Text, { className: styles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, duration)))));
};
export default TourSlide;
