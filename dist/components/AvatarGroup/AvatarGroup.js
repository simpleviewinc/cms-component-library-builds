import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Avatar from '../Avatar/Avatar';
import { WrapLink } from '../Link';
import styles from './AvatarGroup.module.css';
/**
 * An avatar image with related text fields.
 */
const AvatarGroup = ({ avatarData, headerText, subHeaderText, link, sizeVariant = 'md', className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'avatar-group',
            sizeVariant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const ariaLabel = otherProps === null || otherProps === void 0 ? void 0 : otherProps['aria-label'];
    const sanitizedArgs = { ...otherProps };
    delete sanitizedArgs['aria-label'];
    return (React.createElement(ErrorBoundary, { name: 'Avatar Group' },
        React.createElement("div", { ref: ref, className: classes, ...sanitizedArgs },
            React.createElement(WrapLink, { className: styles.wrapper, "aria-label": ariaLabel, link: (link === null || link === void 0 ? void 0 : link.url) ? { url: link.url } : undefined },
                React.createElement(Avatar, { ...avatarData, avatarSize: sizeVariant }),
                React.createElement("div", null,
                    React.createElement("p", { className: styles.header }, headerText),
                    subHeaderText && (React.createElement("p", { className: styles['sub-header'] }, subHeaderText)))))));
};
export default AvatarGroup;
