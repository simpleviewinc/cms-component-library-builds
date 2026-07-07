import React from 'react';
import TidbitLayoutTemplate from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import styles from '../Tidbit.module.css';
const BlogTidbit = ({ heading = 2, className = '', category, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['blog', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(TidbitLayoutTemplate, { className: classes, heading: heading, metaTextTitle: category === null || category === void 0 ? void 0 : category.title, ref: ref, ...otherProps }));
};
export default BlogTidbit;
