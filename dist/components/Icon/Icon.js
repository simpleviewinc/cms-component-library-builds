import React from 'react';
import { config, } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon, } from '@fortawesome/react-fontawesome';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import '@fortawesome/fontawesome-svg-core/styles.css';
import styles from './Icon.module.css';
config.autoAddCss = false;
export var IconSizes;
(function (IconSizes) {
    IconSizes["xs"] = "0.625rem";
    IconSizes["sm"] = "0.875rem";
    IconSizes["md"] = "1.125rem";
    IconSizes["lg"] = "1.375rem";
    IconSizes["xl"] = "1.625rem";
    IconSizes["2xl"] = "2.125rem";
})(IconSizes || (IconSizes = {}));
/**
 * The Icon component displays Font Awesome icons (v6 https://fontawesome.com/v6/search).
 *
 * To use, import an icon from a Font Awesome package (e.g., `@fortawesome/pro-solid-svg-icons`) and pass it to the `def` prop.
 *
 * Example: `import { faCaretRight } from '@fortawesome/pro-solid-svg-icons';` `<Icon def={faCaretRight} />`
 */
const Icon = ({ def: iconDef, widthType = 'fixed', iconSize = 'md', customSize, className = '', ref, ...props }) => {
    const classes = getClasses({
        classes: ['icon', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const size = iconSize === 'custom'
        ? `${customSize}rem`
        : IconSizes[iconSize];
    const isFixedWidth = widthType === 'fixed';
    const fixedSize = `calc(${size} + 2px)`;
    const wrapperStyles = {
        '--icon-font-size': size,
        '--icon-container-size': isFixedWidth ? fixedSize : 'inherit',
    };
    return (React.createElement(ErrorBoundary, { name: 'Icon' },
        React.createElement("div", { className: classes, style: wrapperStyles },
            React.createElement(FontAwesomeIcon, { ref: ref, icon: iconDef, fixedWidth: false, ...props }))));
};
export default Icon;
