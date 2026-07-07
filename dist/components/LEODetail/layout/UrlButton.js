import React from 'react';
import { faChevronRight, faGlobe, } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import Link from '../../Link';
import Icon from '../../Icon';
import styles from '../LEODetail.module.css';
const UrlButton = ({ url, variant = 'primary', text = 'Visit Website', startIcon = {
    def: faGlobe,
    iconSize: 'md',
}, useEndIcon, endIcon = {
    def: faChevronRight,
    iconSize: 'md',
}, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'link-button',
            useEndIcon ? 'icons' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'UrlButton' },
        React.createElement(Link, { ref: ref, className: classes, to: { url }, variant: variant, ...otherProps },
            React.createElement("span", { className: styles['link-button-content'] },
                startIcon !== null && React.createElement(Icon, { ...startIcon }),
                text,
                useEndIcon && React.createElement(Icon, { ...endIcon })))));
};
export default UrlButton;
