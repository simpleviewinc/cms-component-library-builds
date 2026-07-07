import React, { useState, useRef } from 'react';
import { faTimes } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import LineClamp from '../LineClamp';
import styles from './FilterTag.module.css';
/**
 * The FilterTag component displays a filter tag, which can be used to remove LEO search filters.
 *
 * The `aria-label` prop will override the default screen reader only label of `Remove filter "{title}"`.
 */
const FilterTag = ({ size = 'sm', variant = 'gray', title, className = '', disabled, ...args }) => {
    const classes = getClasses({
        classes: [
            'filter-tag',
            size,
            variant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const ariaLabel = (args === null || args === void 0 ? void 0 : args['aria-label']) || `Remove filter "${title}"`;
    const elRef = useRef(null);
    const sanitizedArgs = { ...args };
    delete sanitizedArgs['aria-label'];
    const [a11yLabel, setA11lyLabel] = useState('');
    return (React.createElement(ErrorBoundary, { name: 'FilterTag' },
        React.createElement("div", { className: classes, "aria-disabled": disabled, ref: elRef },
            React.createElement("span", { className: 'sr-only', "aria-relevant": 'all', "aria-live": 'polite' }, a11yLabel),
            React.createElement("button", { className: styles['mobile-button'], "aria-label": ariaLabel, ...sanitizedArgs }),
            React.createElement("span", { className: styles.title, "aria-hidden": 'true', onMouseEnter: () => setA11lyLabel(`${title} filter`), onMouseLeave: () => setA11lyLabel('') },
                React.createElement(LineClamp, { maxLine: 1 }, title)),
            React.createElement("div", { className: styles['button-wrapper'] },
                React.createElement("button", { disabled: disabled, className: styles.button, "aria-label": ariaLabel, onMouseEnter: () => setA11lyLabel(`${ariaLabel}`), onMouseLeave: () => setA11lyLabel(''), ...sanitizedArgs }),
                React.createElement(Icon, { def: faTimes, "aria-hidden": 'true', iconSize: 'custom', widthType: 'inherit' })))));
};
export default FilterTag;
