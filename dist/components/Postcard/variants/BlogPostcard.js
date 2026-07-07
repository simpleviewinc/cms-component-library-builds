import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import PostcardLayout from '../layout/PostcardLayout';
import LineClamp from '../../LineClamp';
import styles from './BlogPostcard.module.css';
const BlogPostcard = ({ heading = 2, className = '', category, teaser, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'blog',
            'postcard-blog',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(PostcardLayout, { ref: ref, className: classes, subtitle: category && (React.createElement(Text, { className: styles.subtitle, variant: 'textSm', weight: 'medium' }, category.title)), heading: heading, ...otherProps }, teaser && (React.createElement("div", { className: styles['text-content'] },
        React.createElement(LineClamp, { maxLine: 3 },
            React.createElement(Text, { className: styles.teaser, variant: 'bodySm', weight: 'medium', ...injectDangerousHtml(teaser) }))))));
};
export default BlogPostcard;
