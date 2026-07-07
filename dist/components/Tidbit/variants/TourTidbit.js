import React from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import TidbitLayoutTemplate from './TidbitLayoutTemplate';
import Icon from '../../Icon';
import styles from '../Tidbit.module.css';
const TourTidbit = ({ heading = 2, className = '', duration, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['tour', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(TidbitLayoutTemplate, { className: classes, heading: heading, metaTextBody: duration && (React.createElement("span", { className: styles['tidbit-time-range'] },
            React.createElement(Icon, { def: faClock, iconSize: 'sm' }),
            React.createElement("span", null, duration))), ref: ref, ...otherProps }));
};
export default TourTidbit;
