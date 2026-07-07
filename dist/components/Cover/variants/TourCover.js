import React from 'react';
import { faClock } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Icon from '../../Icon';
import styles from '../Cover.module.css';
import Sticker from '../../Sticker';
const TourCover = ({ heading = 2, className = '', favoritesKey = 'listing', category, region, duration, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['cover-tour', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, sticker: category && (React.createElement(Sticker, { className: styles['cover-tag'], colorVariant: 'brand', size: 'small', title: category.title })), favoritesKey: favoritesKey, ...otherProps, className: classes },
        region && (React.createElement(Text, { as: 'p', variant: 'textXs', weight: 'medium' }, region.title)),
        duration && (React.createElement(Text, { as: 'div', className: styles['icon-item'], variant: 'textXs', weight: 'medium' },
            React.createElement(Icon, { def: faClock, iconSize: 'sm', widthType: 'fixed' }),
            duration))));
};
export default TourCover;
