import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { Text } from '../Text';
import styles from './SocialIconContainer.module.css';
/**
 * The Social Icons component displays any number of social media links with icons, plus an optional title.
 *
 * The following CSS variables can be used to override default styles:
 * - `--social-icon-title-color-override` sets the color of the title, if one is present.
 * - Also see `SocialIcon` component for icon specific variables.
 */
const SocialIconContainer = ({ children, title = undefined, heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['social-icons', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'SocialIcons' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            !!(title === null || title === void 0 ? void 0 : title.trim().length) && (React.createElement(Text, { className: styles.title, as: `h${heading}`, variant: 'displayXs', weight: 'semibold' }, title)),
            React.createElement("ul", { className: styles.list, "aria-label": 'social media links' }, children))));
};
export default SocialIconContainer;
