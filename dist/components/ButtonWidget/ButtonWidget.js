import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import styles from './ButtonWidget.module.css';
/**
 * The Button Widget renders a button link with an optional horizontal alignment
 */
const ButtonWidget = ({ link, buttonText, alignment = 'left', className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'button-widget',
            `align-${alignment}`,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const ariaLabel = otherProps === null || otherProps === void 0 ? void 0 : otherProps['aria-label'];
    const sanitizedArgs = { ...otherProps };
    delete sanitizedArgs['aria-label'];
    return (React.createElement(ErrorBoundary, { name: 'ButtonWidget' },
        React.createElement("div", { ref: ref, className: classes, ...sanitizedArgs },
            React.createElement(Link, { className: styles.button, ...link, "aria-label": ariaLabel }, buttonText))));
};
export default ButtonWidget;
