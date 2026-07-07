import React from 'react';
import { faPersonHiking } from '@fortawesome/sharp-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import DifficultySticker from '../../DifficultySticker';
import Icon from '../../Icon';
import trailStyles from './TrailSlide.module.css';
import styles from '../LEOSlide.module.css';
const TrailSlide = ({ difficulty, region, category, distance, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'leo-slide-trail',
            'trail',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(LEOSlideLayout, { favoritesKey: 'trail', ...otherProps, className: classes, stickerContent: difficulty && React.createElement(DifficultySticker, { level: difficulty }) },
        region && (React.createElement(Text, { className: styles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, region.title)),
        category && (React.createElement(Text, { className: `${styles['meta-text']} ${trailStyles['hide-on-mobile']}`, as: 'p', variant: 'textSm', weight: 'medium' }, category.title)),
        distance && (React.createElement("div", { className: styles['meta-wrapper'] },
            React.createElement(Icon, { def: faPersonHiking, iconSize: 'sm', widthType: 'fixed' }),
            React.createElement(Text, { className: styles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, distance)))));
};
export default TrailSlide;
