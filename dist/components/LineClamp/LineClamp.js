import React from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LineClamp.module.css';
/**
 * A utility component to clamp the number of lines of text.
 *
 * The CSS variable `--line-clamp-max-line-override` can be used to override the number of lines of text that are shown.
 */
const LineClamp = ({ children, maxLine = 1, className = '', ref, ...props }) => {
    const classes = getClasses({
        classes: ['line-clamp', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'LineClamp' },
        React.createElement("span", { ref: ref, className: classes, style: {
                '--line-clamp-max-line': maxLine,
            }, ...props }, children)));
};
export default LineClamp;
