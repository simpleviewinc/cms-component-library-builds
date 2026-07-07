import React from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './List.module.css';
/**
 * The List component creates an ordered or unordered list as well as any sublists provided in the `children` prop
 */
export const List = ({ children, type = 'unordered', showListMarkers = false, className = '', ref, ...props }) => {
    const Component = type === 'unordered' ? 'ul' : 'ol';
    const classes = getClasses({
        classes: ['list', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'List' },
        React.createElement(Component, { ref: ref, className: classes, "data-show-markers": showListMarkers, ...props }, children)));
};
/**
 * The ListItem component creates an `<li>` element to be inserted into the List component (or another ordered or unordered list)
 */
export const ListItem = ({ children, className = '', ref, ...props }) => {
    const classes = getClasses({
        classes: ['list-item', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement("li", { ref: ref, className: classes, ...props }, children));
};
