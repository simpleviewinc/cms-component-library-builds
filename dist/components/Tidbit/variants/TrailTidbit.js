import React from 'react';
import { faCircleSmall } from '@fortawesome/pro-solid-svg-icons';
import TidbitLayoutTemplate from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import DifficultySticker from '../../DifficultySticker';
import styles from '../Tidbit.module.css';
const TrailTidbit = ({ heading = 2, className = '', difficulty, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['trail', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(TidbitLayoutTemplate, { className: classes, heading: heading, metaTextTitle: difficulty && (React.createElement(DifficultySticker, { className: styles['tidbit-difficulty'], level: difficulty, startIcon: faCircleSmall })), ref: ref, ...otherProps }));
};
export default TrailTidbit;
