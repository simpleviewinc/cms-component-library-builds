import React from 'react';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon/Icon';
import Button from '../Button';
import ErrorBoundary from '../ErrorBoundary';
import styles from './IconButton.module.css';
/**
 * The IconButton component uses the Button and Icon components to create a custom icon button
 */
const IconButton = ({ def, label, iconSize = 'md', variant = 'primary', size = 'medium', className = '', ref, ...props }) => {
    const classes = getClasses({
        classes: ['icon-button', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Icon Button' },
        React.createElement(Button, { ref: ref, className: classes, size: size, variant: variant, "aria-label": label, ...props },
            React.createElement(Icon, { def: def, iconSize: iconSize }))));
};
export default IconButton;
