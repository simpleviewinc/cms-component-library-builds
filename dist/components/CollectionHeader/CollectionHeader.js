import React from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import Icon from '../Icon';
import { Text } from '../Text';
import styles from './CollectionHeader.module.css';
const CollectionHeader = ({ className = '', title: rowTitle, heading: rowHeading = 2, link: linkDetails, linkEndIcon: rowLinkEndIcon = {
    def: faChevronRight,
    iconSize: 'sm',
}, buttonName: buttonLabel = 'View All', separator = false, ref, ...otherProps }) => {
    var _a;
    const classList = ['collection-header'];
    if (separator) {
        classList.push('with-separator');
    }
    const classes = getClasses({
        classes: [...classList, ...className.trim().split(' ')],
        cssModules: [styles],
    });
    if (!rowTitle) {
        return null;
    }
    return (React.createElement(ErrorBoundary, { name: 'CollectionHeader' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement(Text, { className: `${styles['row-title']}`, as: `h${rowHeading}`, variant: 'displayXs', weight: 'semibold' }, rowTitle),
            ((_a = linkDetails === null || linkDetails === void 0 ? void 0 : linkDetails.to) === null || _a === void 0 ? void 0 : _a.url) && (React.createElement(Link, { ...linkDetails, to: linkDetails.to, size: linkDetails.size || 'small', variant: linkDetails.variant || 'linkGray' },
                buttonLabel,
                rowLinkEndIcon && React.createElement(Icon, { ...rowLinkEndIcon }))))));
};
export default CollectionHeader;
