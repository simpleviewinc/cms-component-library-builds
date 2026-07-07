import React from 'react';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import LineClamp from '../../LineClamp';
import { Text } from '../../Text';
import { getClasses } from '../../../lib/componentLib';
import { injectDangerousHtml } from '../../../utils/utils';
import styles from '../ImageTidbit.module.css';
const BlogImageTidbit = ({ heading = 2, className = '', teaser, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['blog', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, ref: ref, ...otherProps }, teaser && (React.createElement(LineClamp, { maxLine: 2 },
        React.createElement(Text, { className: styles.description, variant: 'bodySm', ...injectDangerousHtml(teaser) })))));
};
export default BlogImageTidbit;
