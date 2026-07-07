import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import styles from '../LEODetail.module.css';
import { WrapLink } from '../../Link';
const HeaderText = ({ text, textProps = { variant: 'textSm', weight: 'medium' }, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['header-wrapper', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'HeaderText' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement("div", { className: styles['header-text-content'] }, text.length > 0 &&
                text.map((content) => {
                    if (!content) {
                        return null;
                    }
                    if (typeof content === 'string') {
                        return (React.createElement(Text, { className: styles.subcat, key: content, ...textProps }, content));
                    }
                    return (React.createElement(WrapLink, { key: content.text, className: styles['link-wrapper'], link: content.url
                            ? { url: content.url }
                            : undefined },
                        React.createElement(Text, { className: styles.subcat, ...textProps }, content.text)));
                })))));
};
export default HeaderText;
