import React from 'react';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import styles from '../ImageTidbit.module.css';
const NavItemImageTidbit = ({ heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['slide', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, titleSize: 'displaySm', ref: ref, ...otherProps }));
};
export default NavItemImageTidbit;
