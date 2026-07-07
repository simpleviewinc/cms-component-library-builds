import React from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Icon from '../../Icon';
import DifficultySticker from '../../DifficultySticker';
import PostcardLayout from '../layout/PostcardLayout';
import styles from './TrailPostcard.module.css';
const TrailPostcard = ({ heading = 2, className = '', favoritesKey = 'trail', difficulty, region, distance, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'trail',
            'postcard-trail',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(PostcardLayout, { ref: ref, className: classes, subtitle: difficulty && (React.createElement(DifficultySticker, { className: styles.difficulty, level: difficulty })), heading: heading, favoritesKey: favoritesKey, ...otherProps },
        React.createElement("div", { className: styles['text-content'] },
            region && (React.createElement(Text, { variant: 'textSm', className: styles.region }, region.title)),
            distance && (React.createElement(Text, { className: styles.distance, variant: 'textSm', weight: 'medium', as: 'div' },
                React.createElement(Icon, { def: faPersonHiking, iconSize: 'sm' }),
                React.createElement("span", { className: styles['icon-item'] }, distance))))));
};
export default TrailPostcard;
