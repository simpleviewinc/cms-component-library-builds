import React from 'react';
import Icon from '../Icon';
import { Text } from '../Text';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Bullet.module.css';
const Bullet = ({ marker, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['bullet', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const bulletIconClass = getClasses({
        classes: ['bullet-icon'],
        cssModules: [styles],
    });
    if (typeof marker === 'string') {
        return (React.createElement(ErrorBoundary, { name: 'Bullet' },
            React.createElement("div", { className: classes, ref: ref },
                React.createElement(Text, { variant: 'displayMd', ...otherProps }, marker))));
    }
    return (React.createElement(ErrorBoundary, { name: 'Bullet' },
        React.createElement("div", { className: classes, ref: ref },
            React.createElement(Icon, { className: bulletIconClass, ...marker }))));
};
export default Bullet;
