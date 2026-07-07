import React from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate from './CardLayoutTemplate';
import Icon from '../../Icon';
import DifficultySticker from '../../DifficultySticker';
import styles from '../Card.module.css';
const TrailCard = ({ difficulty, region, distance, favoritesKey = 'trail', heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['card-trail', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const hasDetailList = !!region || !!distance;
    return (React.createElement(CardLayoutTemplate, { ref: ref, heading: heading, sticker: difficulty && (React.createElement(DifficultySticker, { className: styles['card-tag'], level: difficulty })), favoritesKey: favoritesKey, ...otherProps, className: classes }, hasDetailList && (React.createElement(React.Fragment, null,
        !!region && (React.createElement(Text, { className: styles.region, variant: 'textXs', weight: 'medium' }, region.title)),
        !!distance && (React.createElement(Text, { className: styles.distance, variant: 'textXs', weight: 'medium', as: 'div' },
            React.createElement(Icon, { def: faPersonHiking, iconSize: 'sm' }),
            React.createElement("span", { className: styles['icon-item'] }, distance)))))));
};
export default TrailCard;
