import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import { WrapLink } from '../../Link';
import { injectDangerousHtml } from '../../../utils/utils';
import styles from '../Tidbit.module.css';
const TidbitLayoutTemplate = ({ link, title, description, teaser, heading = 2, metaTextTitle, metaTextBody, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['tidbit', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement("article", { className: classes, ref: ref, ...otherProps },
        metaTextTitle && (React.createElement(Text, { as: 'span', variant: 'textSm', weight: 'medium', className: styles['tidbit-meta-title'] }, metaTextTitle)),
        React.createElement(WrapLink, { className: styles['title-text'], link: link },
            React.createElement(Text, { className: styles['tidbit-title'], as: `h${heading}`, variant: 'textLg', weight: 'semibold' }, title)),
        metaTextBody && (React.createElement(Text, { as: 'span', variant: 'textSm', weight: 'medium', className: styles['tidbit-meta-body'] }, metaTextBody)),
        (description || teaser) && (React.createElement(LineClamp, { className: styles['tidbit-description-clamp'], maxLine: 2 },
            React.createElement(Text, { as: 'p', variant: 'bodySm', className: styles['tidbit-description'], ...injectDangerousHtml(description || teaser) })))));
};
export default TidbitLayoutTemplate;
