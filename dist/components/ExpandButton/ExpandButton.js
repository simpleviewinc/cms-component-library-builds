import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Button from '../Button';
import styles from '../Button/Button.module.css';
/**
 * ExpandButton outputs a button with an icon and custom text. Ideal for triggering hidden content to show.
 */
const ExpandButton = ({ children, icon = undefined, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['expand-button', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const ariaLabel = otherProps === null || otherProps === void 0 ? void 0 : otherProps['aria-label'];
    const sanitizedArgs = { ...otherProps };
    delete sanitizedArgs['aria-label'];
    return (React.createElement(ErrorBoundary, { name: 'ExpandButton' },
        React.createElement(Button, { className: classes, ref: ref, label: ariaLabel || 'expand content', size: 'small', startIcon: icon && {
                def: icon,
                iconSize: 'md',
            }, ...sanitizedArgs }, children)));
};
export default ExpandButton;
