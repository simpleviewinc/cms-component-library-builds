import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import styles from './ButtonGroup.module.css';
/**
 * The buttons can be grouped by wrapping them with the ButtonGroup component.
 * They need to be immediate children.
 */
const ButtonGroup = ({ className = '', children, ref, ...args }) => {
    const classes = getClasses({
        classes: ['button-group', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'ButtonGroup' },
        React.createElement("div", { ref: ref, className: classes, role: 'group', ...args }, children)));
};
export default ButtonGroup;
