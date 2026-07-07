import React from 'react';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import { Text } from '../Text';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Intro.module.css';
const Intro = ({ title, body = undefined, ctaText = undefined, ctaLink = undefined, heading = 1, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['intro', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Intro' },
        React.createElement("div", { className: classes, ref: ref, ...otherProps },
            React.createElement("div", { className: styles['intro-content'] },
                React.createElement(Text, { className: styles['intro-title'], as: `h${heading}`, variant: 'displayLg' }, title),
                !!body && !!body.length && (React.createElement(Text, { className: styles['intro-body'] }, body)),
                !!ctaLink && !!ctaText && (React.createElement(Link, { className: styles['intro-cta'], to: ctaLink, variant: 'secondary' }, ctaText))))));
};
export default Intro;
