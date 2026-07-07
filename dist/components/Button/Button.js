import React from 'react';
import Icon from '../Icon';
import { getClasses } from '../../lib/componentLib';
import { LinkButtonStyleVariants, LinkButtonSizes, } from '../../types/link-button';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Button.module.css';
const buttonIconSizeMap = {
    small: 'sm',
    medium: 'sm',
    large: 'md',
    xlarge: 'md',
    xxlarge: 'lg',
};
/**
 * The button component is used to trigger an action or event where the primary intention is not navigation.
 *
 * The `startIcon` and `endIcon` properties accept a `name` and `appearance`, see [Font Awesome](https://fontawesome.com/v6/search) for all available icons.
 *
 * The following sampling of CSS variables can used to with the `custom` variant for custom styling:
 * - `--custom-btn-text-color` sets the color of the button text.
 * - `--custom-btn-bg-color` sets the color of the button background.
 * - `--custom-btn-font-size` sets the font size of the button text.
 * - `--custom-btn-inline-padding` and `--custom-block-padding` sets the button padding.
 *
 * See the `Custom Button` story for the full list of CSS variables.
 */
const Button = ({ children, className = '', size = 'medium', variant = 'primary', label, as, startIcon, endIcon, ref, ...props }) => {
    const Component = as || 'button';
    const variantClass = variant === 'custom'
        ? 'custom'
        : LinkButtonStyleVariants[variant];
    let linkColor = '';
    if (variant === 'linkGray') {
        linkColor = 'gray';
    }
    if (variant === 'linkWhite') {
        linkColor = 'white';
    }
    const isIconOnlyButton = children === undefined ? 'icon-btn' : '';
    const sizeClass = LinkButtonSizes[size];
    const classes = getClasses({
        classes: [
            'btn',
            variantClass,
            linkColor,
            isIconOnlyButton,
            sizeClass,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const startIconSize = (() => {
        if (startIcon === null || startIcon === void 0 ? void 0 : startIcon.iconSize)
            return startIcon.iconSize;
        return (buttonIconSizeMap === null || buttonIconSizeMap === void 0 ? void 0 : buttonIconSizeMap[size]) || 'md';
    })();
    const endIconSize = (() => {
        if (endIcon === null || endIcon === void 0 ? void 0 : endIcon.iconSize)
            return endIcon.iconSize;
        return (buttonIconSizeMap === null || buttonIconSizeMap === void 0 ? void 0 : buttonIconSizeMap[size]) || 'md';
    })();
    return (React.createElement(ErrorBoundary, { name: 'Button' },
        React.createElement(Component, { ref: ref, className: classes, "aria-label": label && label, ...props },
            startIcon && (React.createElement(Icon, { ...startIcon, className: `${styles.icon} ${styles['start-icon']}`, widthType: children !== undefined ? 'inherit' : 'fixed', iconSize: startIconSize })),
            children && React.createElement("span", null, children),
            endIcon && (React.createElement(Icon, { ...endIcon, className: `${styles.icon} ${styles['end-icon']}`, widthType: children !== undefined ? 'inherit' : 'fixed', iconSize: endIconSize })))));
};
export default Button;
