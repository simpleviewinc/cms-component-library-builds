import React from 'react';
import { getClasses } from '../../lib/componentLib';
import { LinkButtonStyleVariants, LinkButtonSizes, } from '../../types/link-button';
import ErrorBoundary from '../ErrorBoundary';
import styles from '../Button/Button.module.css';
/**
 * The Link component is used to trigger an action or event where the primary intention is navigation.
 *
 * The `target` property can be specified in two places, either as a property of the `to` object, or
 * as a prop on the Link component itself. If both are specified, the `to` object is ignored.
 * This way, you can override the target without modifing the `to` object.
 */
const Link = ({ children, to, size = 'medium', variant = 'link', className = '', 
/* eslint-disable @typescript-eslint/no-unused-vars */
// @ts-expect-error not in type, desctructed to avoid passing to <a>
href, 
/* eslint-enable @typescript-eslint/no-unused-vars */
target, ref, ...props }) => {
    const variantClass = LinkButtonStyleVariants[variant];
    const sizeClass = LinkButtonSizes[size];
    const isButton = [
        'primary',
        'primaryWhite',
        'secondary',
        'secondaryGray',
        'secondaryWhite',
    ].some((linkStyle) => variant === linkStyle);
    const classes = getClasses({
        classes: [
            'link',
            variantClass,
            isButton ? 'link-btn' : '',
            variant === 'linkGray' ? 'gray' : '',
            sizeClass,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const { url } = to;
    const linkTarget = target || to.target || undefined;
    return (React.createElement(ErrorBoundary, { name: 'Link' },
        React.createElement("a", { ref: ref, className: classes, href: url, target: linkTarget, ...props }, children)));
};
export default Link;
