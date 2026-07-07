import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import styles from './DateButton.module.css';
/**
 * DateButton provides a button for date selection in a calendar.
 */
const DateButton = ({ dayOfMonth, size = 'sm', active = false, selected = false, rangePosition = 'middle', className = '', ref, ...args }) => {
    const classesArr = ['date-button', size];
    if (active) {
        classesArr.push('active');
    }
    if (selected) {
        classesArr.push('selected');
        classesArr.push(`position-${rangePosition}`);
    }
    const classes = getClasses({
        classes: [...classesArr, ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement("button", { ref: ref, className: classes, ...args }, dayOfMonth));
};
export default DateButton;
