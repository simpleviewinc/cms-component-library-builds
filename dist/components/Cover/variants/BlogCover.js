import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import styles from '../Cover.module.css';
import { Text } from '../../Text';
const BlogCover = ({ heading = 2, className = '', category, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['cover-blog', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, sticker: category && (React.createElement(Text, { className: styles['cover-header-tag'], variant: 'textXs', weight: 'medium' }, category.title)), ...otherProps, className: classes }));
};
export default BlogCover;
