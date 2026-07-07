import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import Icon from '../../Icon';
import { Text } from '../../Text';
import styles from '../LEODetail.module.css';
const SidebarDetail = ({ icon, textProps, children, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['sidebar-detail', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Sidebar Detail' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            icon !== undefined && (React.createElement(Icon, { ...icon, iconSize: icon.iconSize, className: icon.className })),
            React.createElement(Text, { className: styles['detail-text'], ...textProps }, children))));
};
export default SidebarDetail;
