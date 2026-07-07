import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { injectDangerousHtml } from '../../utils/utils';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon/Icon';
import LineClamp from '../LineClamp';
import { Text } from '../Text';
import { WrapLink } from '../Link';
import styles from './IconTidbit.module.css';
/**
 * The IconTidbit component displays an icon with a title and description.
 */
const IconTidbit = ({ title, description, icon, link, heading = 3, className = '', ref, ...args }) => {
    var _a;
    const hasDescription = !!description;
    const classes = getClasses({
        classes: [
            'icon-tidbit',
            !hasDescription
                ? 'without-description'
                : 'with-description',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    if (typeof process !== 'undefined' &&
        ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
        if (typeof icon === 'number') {
            if (icon < 0 || icon > 999) {
                // eslint-disable-next-line no-console
                console.warn(`IconTidbit: Invalid number: ${icon}. Number must be between 0 and 999.`);
            }
        }
        else if (typeof icon === 'string') {
            if (icon.length > 3) {
                // eslint-disable-next-line no-console
                console.warn(`IconTidbit: Invalid string: ${icon}. String must be 3 characters or less.`);
            }
        }
    }
    return (React.createElement(ErrorBoundary, { name: 'IconTidbit' },
        React.createElement("article", { ref: ref, className: classes, ...args },
            React.createElement(WrapLink, { className: styles['content-wrapper'], link: link },
                React.createElement("div", { className: styles['icon-wrapper'] }, typeof icon === 'object' ? (React.createElement(Icon, { def: icon, iconSize: '2xl', widthType: 'fixed' })) : (React.createElement(Text, { as: 'span', variant: 'displayMd', weight: 'bold' }, icon))),
                React.createElement("div", { className: styles['text-wrapper'] },
                    title && (React.createElement(Text, { as: `h${heading}`, variant: hasDescription
                            ? 'textLg'
                            : 'displayXs', weight: 'semibold', className: styles.title }, title)),
                    hasDescription && (React.createElement(LineClamp, { maxLine: 2 },
                        React.createElement(Text, { as: 'p', variant: 'bodySm', weight: 'regular', className: styles.description, ...injectDangerousHtml(description) }))))))));
};
export default IconTidbit;
