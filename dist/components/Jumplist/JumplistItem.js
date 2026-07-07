import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { Text } from '../Text';
import { slugify } from '../../lib/urlLib';
import styles from './JumplistItem.module.css';
/**
 * Items for use with Jumplist
 */
const JumplistItem = ({ title, titleVariant = 'displayXs', titleWeight = 'semibold', hideTitle, heading = 3, children, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['jumplist-item', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'JumplistItem' },
        React.createElement("div", { id: slugify(title), ref: ref, className: classes, ...otherProps },
            !hideTitle && (React.createElement(Text, { as: `h${heading}`, variant: titleVariant, weight: titleWeight, className: `heading ${styles.heading}` }, title)),
            children)));
};
export default JumplistItem;
