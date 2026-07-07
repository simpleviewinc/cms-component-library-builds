import React, { forwardRef } from 'react';
import ErrorBoundary from '../../../ErrorBoundary';
import { getClasses } from '../../../../lib/componentLib';
import styles from './LEOBullets.module.css';
import LEOBulletsItem from './LEOBulletsItem';
const LEOBullets = forwardRef(function LEOBullets({ items, className = '', ...otherProps }, ref) {
    const classes = getClasses({
        classes: ['leo-bullets', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'LEOBullets' },
        React.createElement("table", { ref: ref, className: classes, ...otherProps }, items.map(({ id, groups }) => (React.createElement(LEOBulletsItem, { key: id, groups: groups }))))));
});
export default LEOBullets;
