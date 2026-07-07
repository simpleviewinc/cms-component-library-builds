import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import PostcardLayout from '../layout/PostcardLayout';
import styles from './NavItemPostcard.module.css';
const NavItemPostcard = ({ heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'navItem',
            'postcard-nav-item',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(PostcardLayout, { ref: ref, className: classes, heading: heading, hidePhotoCredit: true, ...otherProps }));
};
export default NavItemPostcard;
