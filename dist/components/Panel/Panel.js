import React from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Panel.module.css';
/**
 * The PanelColumn component is used to fill the Panel component with columns of variable width
 */
export const PanelColumn = ({ size, children, className = '', style = {}, ref, ...props }) => {
    const classes = getClasses({
        classes: ['panel-column', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement("div", { className: classes, ref: ref, style: {
            '--col-size': size,
            ...style,
        }, ...props }, children));
};
/**
 * The Panel component takes any number of PanelColumn components as children and arranges them in a row
 */
export const Panel = ({ children, as, className = '', ...props }) => {
    const classes = getClasses({
        classes: ['panel', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const Component = as || 'div';
    return (React.createElement(ErrorBoundary, { name: 'Panel' },
        React.createElement("div", { className: styles['panel-container'] },
            React.createElement(Component, { className: classes, ...props }, children))));
};
