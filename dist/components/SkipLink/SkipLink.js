import React from 'react';
import { getClasses } from '../../lib/componentLib';
import { Text } from '../Text';
import Link from '../Link';
import ErrorBoundary from '../ErrorBoundary';
import styles from './SkipLink.module.css';
const SkipLink = ({ text, anchor, className = '', ref, ...props }) => {
    const classes = getClasses({
        classes: ['skip-link', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Skip Link' },
        React.createElement(Link, { ref: ref, to: { url: anchor }, className: classes, ...props },
            React.createElement(Text, null, text))));
};
export default SkipLink;
