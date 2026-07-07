import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import CardLayoutTemplate from './CardLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../Card.module.css';
const BlogCard = ({ category, teaser, heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['card-blog', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CardLayoutTemplate, { ref: ref, heading: heading, sticker: category && (React.createElement(Text, { className: styles['card-header-tag'], variant: 'textXs', weight: 'medium' }, category.title)), ...otherProps, className: classes }, teaser && (React.createElement(LineClamp, { maxLine: 3 },
        React.createElement(Text, { className: styles.teaser, variant: 'bodySm', weight: 'medium', ...injectDangerousHtml(teaser) })))));
};
export default BlogCard;
