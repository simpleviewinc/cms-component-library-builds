import React from 'react';
import { getClasses } from '../../lib/componentLib';
import { WrapLink } from '../Link';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Tag.module.css';
export var TagStyleVariants;
(function (TagStyleVariants) {
    TagStyleVariants["sticker"] = "tag-sticker";
    TagStyleVariants["tag"] = "tag-tag";
})(TagStyleVariants || (TagStyleVariants = {}));
/**
 * The tag component is used to display a small singular piece of information.
 */
const Tag = ({ title, link = undefined, variant = 'tag', className = '', ref, ...props }) => {
    const variantClass = TagStyleVariants[variant];
    const classes = getClasses({
        classes: ['tag', variantClass, ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Tag' },
        React.createElement("div", { ref: ref, className: classes, ...props },
            React.createElement(WrapLink, { ...(link !== undefined ? { link } : {}) }, title))));
};
export default Tag;
