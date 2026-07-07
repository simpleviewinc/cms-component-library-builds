import React from 'react';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Sticker.module.css';
/**
 * The sticker component helps highlight important information. It's primarily used for communicating secondary or additional information to text.
 */
const Sticker = ({ title, colorVariant = 'brand', size = 'small', startIcon, endIcon, className = '', ref, ...props }) => {
    const isIconOnly = title === undefined || title === '' ? 'icon-sticker' : '';
    const classes = getClasses({
        classes: [
            'sticker',
            size,
            `color-${colorVariant}`,
            isIconOnly,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Sticker' },
        React.createElement("span", { ref: ref, className: classes, ...props },
            title && startIcon && (React.createElement(Icon, { ...startIcon, className: styles.icon, widthType: title === undefined || title === ''
                    ? 'fixed'
                    : 'inherit', iconSize: size === 'large' && !isIconOnly
                    ? 'sm'
                    : 'xs' })),
            title && React.createElement("span", null, title),
            endIcon && (React.createElement(Icon, { ...endIcon, className: styles.icon, widthType: title === undefined || title === ''
                    ? 'fixed'
                    : 'inherit', iconSize: size === 'large' && !isIconOnly
                    ? 'sm'
                    : 'xs' })))));
};
export default Sticker;
