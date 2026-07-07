import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import styles from './AmenityLabel.module.css';
/**
 * A visual indication of an amenity that a listing has.
 *
 * The `aria-label` prop will override the default screen reader only label of "Amenity".
 *
 * See the "System Assets/Icon" component for icon options.
 */
const AmenityLabel = ({ title, icon, size = 'sm', className = '', ref, ...args }) => {
    var _a;
    const classes = getClasses({
        classes: [
            'amenity-label',
            size,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const ariaLabel = (args === null || args === void 0 ? void 0 : args['aria-label']) || 'Amenity';
    const sanitizedArgs = { ...args };
    delete sanitizedArgs['aria-label'];
    if (!title) {
        if (typeof process !== 'undefined' &&
            ((_a = process === null || process === void 0 ? void 0 : process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.error('`title` prop is required for `AmenityLabel`');
        }
        return null;
    }
    return (React.createElement(ErrorBoundary, { name: 'AmenityLabel' },
        React.createElement("div", { ref: ref, className: classes, ...sanitizedArgs },
            !!icon && (React.createElement(Icon, { ...icon, className: styles.icon, iconSize: 'custom', widthType: 'fixed' })),
            React.createElement("span", { className: styles.title },
                React.createElement("span", { className: 'sr-only' }, ariaLabel),
                title))));
};
export default AmenityLabel;
