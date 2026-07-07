import React from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Grid.module.css';
/**
 * The grid component is used to render items
 * in a grid structure.
 */
const Grid = ({ as, cols, style = {}, className = '', children, ...props }) => {
    const Component = as || 'div';
    const classes = getClasses({
        classes: [
            'grid',
            cols === 'auto' ? 'auto' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    function handleCols(obj) {
        const rtn = {};
        if (obj && typeof obj === 'object') {
            const keys = Object.keys(obj);
            keys.forEach((key) => {
                rtn[`--${key}-cols`] = obj[key];
            });
        }
        return rtn;
    }
    const colsIsNumber = typeof cols === 'number';
    const colStyles = colsIsNumber
        ? handleCols({ lg: cols, xl: cols })
        : handleCols(cols);
    return (React.createElement(ErrorBoundary, { name: 'Grid' },
        React.createElement(Component, { className: classes, style: { ...style, ...colStyles }, ...props },
            React.createElement("div", { className: styles.inner }, children))));
};
export default Grid;
