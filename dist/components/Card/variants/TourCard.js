import React from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate from './CardLayoutTemplate';
import Icon from '../../Icon';
import Sticker from '../../Sticker';
import styles from '../Card.module.css';
const TourCard = ({ region, category, duration, favoritesKey = 'listing', heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['card-tour', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const hasDetailList = !!region || !!duration;
    return (React.createElement(CardLayoutTemplate, { ref: ref, heading: heading, sticker: (category === null || category === void 0 ? void 0 : category.title) && (React.createElement(Sticker, { className: styles['card-tag'], colorVariant: 'brand', size: 'medium', title: category.title })), favoritesKey: favoritesKey, ...otherProps, className: classes }, hasDetailList && (React.createElement(React.Fragment, null,
        !!region && (React.createElement(Text, { className: styles.region, variant: 'textXs', weight: 'medium' }, region.title)),
        !!duration && (React.createElement(Text, { className: styles['time-range'], variant: 'textXs', weight: 'medium', as: 'div' },
            React.createElement(Icon, { def: faClock, iconSize: 'sm' }),
            React.createElement("span", null, duration)))))));
};
export default TourCard;
