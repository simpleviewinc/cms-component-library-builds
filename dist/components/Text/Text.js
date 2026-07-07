import React from 'react';
import { getClasses } from '../../lib/componentLib';
import TextStyleVariants, { TextWeightVariants, } from './TextStyleVariants';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Text.module.css';
/**
 * The text component is used to render text
 * and paragraphs
 */
const Text = ({ as, variant = 'bodySm', weight = 'regular', children, className = '', ...extraProps }) => {
    const Component = as || 'p';
    const variantClass = variant
        ? TextStyleVariants[variant]
        : TextStyleVariants.bodySm;
    const variantWeightClass = weight
        ? TextWeightVariants[weight]
        : TextWeightVariants.regular;
    const classes = getClasses({
        classes: [
            'text',
            variantClass,
            variantWeightClass,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Text' },
        React.createElement(Component, { className: classes, ...extraProps }, children)));
};
export default Text;
