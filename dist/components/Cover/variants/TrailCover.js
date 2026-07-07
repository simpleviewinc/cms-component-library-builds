import React from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Icon from '../../Icon';
import styles from '../Cover.module.css';
import DifficultySticker from '../../DifficultySticker';
const TrailCover = ({ heading = 2, className = '', favoritesKey = 'trail', region, distance, difficulty, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['cover-trail', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, sticker: difficulty && (React.createElement(DifficultySticker, { className: styles['cover-tag'], level: difficulty })), favoritesKey: favoritesKey, ...otherProps, className: classes },
        region && (React.createElement(Text, { variant: 'textXs', weight: 'medium' }, region.title)),
        distance && (React.createElement(Text, { as: 'div', className: styles['icon-item'], variant: 'textXs', weight: 'medium' },
            React.createElement(Icon, { def: faPersonHiking, iconSize: 'sm', widthType: 'fixed' }),
            distance))));
};
export default TrailCover;
