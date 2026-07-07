import React from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import Icon from '../../Icon';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
const TrailImageTidbit = ({ heading = 2, className = '', favoritesKey = 'trail', region, distance, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['trail', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, ref: ref, favoritesKey: favoritesKey, ...otherProps },
        region && (React.createElement(Text, { className: `${styles['meta-text']} ${styles.region}`, variant: 'textMd', weight: 'medium' }, region.title)),
        distance && (React.createElement("div", { className: `${styles['meta-text']} ${styles['icon-text']} ${styles.distance}` },
            React.createElement(Icon, { def: faPersonHiking, className: styles['trail-icon'], widthType: 'inherit' }),
            React.createElement(Text, { as: 'span', variant: 'textMd' }, distance)))));
};
export default TrailImageTidbit;
