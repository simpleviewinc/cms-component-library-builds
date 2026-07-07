import React from 'react';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon/Icon';
import { WrapLink } from '../Link';
import { Text } from '../Text';
import ErrorBoundary from '../ErrorBoundary';
import styles from './IconTile.module.css';
/**
 * Icon Tile renders data as a simple tile with a flat background, icon, and some text, all wrapped in an optional link.
 */
const IconTile = (props) => {
    const { title, icon, heading = 2, className = '', ...otherProps } = props;
    const classes = getClasses({
        classes: ['icon-tile', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Icon Tile' },
        React.createElement(WrapLink, { className: classes, "aria-label": title, ...otherProps },
            React.createElement(Icon, { def: icon, widthType: 'inherit' }),
            React.createElement(Text, { as: `h${heading}`, variant: 'textXs', weight: 'semibold', className: styles['icon-tile-title'] }, title))));
};
export default IconTile;
