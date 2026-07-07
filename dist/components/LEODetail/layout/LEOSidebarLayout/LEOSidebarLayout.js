import React from 'react';
import ErrorBoundary from '../../../ErrorBoundary';
import { getClasses } from '../../../../lib/componentLib';
import styles from './LEOSidebarLayout.module.css';
/**
 * To be used in the LEO Detail component. This is the layout for the contact info and other similar content of a LEO detail page.
 */
const LEOSidebarLayout = ({ children, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['leo-sidebar-layout', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'LEOSidebarLayout' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps }, children)));
};
export default LEOSidebarLayout;
