import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import styles from '../Cover.module.css';
const NavItemCover = ({ heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['cover-nav', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, ...otherProps, className: classes }));
};
export default NavItemCover;
