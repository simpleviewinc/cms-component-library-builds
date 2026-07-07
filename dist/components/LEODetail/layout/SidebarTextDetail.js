import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import styles from '../LEODetail.module.css';
const SidebarTextDetail = ({ header, body, bodyUrl, bodyTextProps, headerTextProps, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'sidebar-text-detail',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Sidebar Text Detail' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            header && (React.createElement(Text, { className: styles['detail-header'], as: 'span', ...headerTextProps }, header)),
            body && (React.createElement(Text, { className: styles['detail-text'], as: 'span', ...bodyTextProps },
                React.createElement(WrapLink, { className: styles['detail-text-link'], link: bodyUrl ? { url: bodyUrl } : undefined }, body))))));
};
export default SidebarTextDetail;
