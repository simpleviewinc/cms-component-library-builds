import React from 'react';
import TidbitLayoutTemplate from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import styles from '../Tidbit.module.css';
const DefaultTidbit = ({ heading = 2, className = '', subtitle, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['slide', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(TidbitLayoutTemplate, { className: classes, heading: heading, metaTextTitle: subtitle, ref: ref, ...otherProps }));
};
export default DefaultTidbit;
