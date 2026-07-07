import React from 'react';
import { faXmarkLarge } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import styles from './NavMenuButton.module.css';
/**
 * The nav menu button is used primarily to open and close the site's main takeover navigation.
 */
const NavMenuButton = ({ menuOpen, setMenuOpen, openIcon, closeIcon, hideMenuText = false, className = '', 'aria-label': ariaLabel = 'toggle navigation menu', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'nav-menu-button',
            menuOpen ? 'active' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const defaultCloseIcon = React.createElement(Icon, { def: faXmarkLarge });
    const defaultOpenIcon = (React.createElement("svg", { width: '36', height: '14', viewBox: '0 0 36 14', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
        React.createElement("circle", { cx: '25.835', cy: '7', r: '5', stroke: 'white', strokeWidth: '2' }),
        React.createElement("path", { d: 'M1.83496 1H17.835', stroke: 'white', strokeWidth: '2', strokeLinecap: 'round' }),
        React.createElement("path", { d: 'M1.83496 7H14.835', stroke: 'white', strokeWidth: '2', strokeLinecap: 'round' }),
        React.createElement("path", { d: 'M1.83496 13H17.835', stroke: 'white', strokeWidth: '2', strokeLinecap: 'round' }),
        React.createElement("path", { d: 'M29.835 10L34.1651 12.5', stroke: 'white', strokeWidth: '2', strokeLinecap: 'round' })));
    let returnIconClass = '';
    const writeIcon = ({ iconProp, defaultIcon, outerClassName, }) => {
        let returnIcon = defaultIcon;
        if (React.isValidElement(iconProp)) {
            returnIcon = iconProp;
            returnIconClass = 'custom-svg';
        }
        if (typeof iconProp === 'object' &&
            (iconProp === null || iconProp === void 0 ? void 0 : iconProp.name)) {
            const { name: iconName, ...otherIconProps } = iconProp;
            returnIconClass = 'fa-icon';
            returnIcon = (React.createElement(Icon, { name: iconName, ...otherIconProps }));
        }
        return (React.createElement("span", { className: `${outerClassName} ${styles[returnIconClass]}`, "aria-hidden": 'true' }, returnIcon));
    };
    const closeIconRender = writeIcon({
        iconProp: closeIcon,
        defaultIcon: defaultCloseIcon,
        outerClassName: styles['close-icon'],
    });
    const openIconRender = writeIcon({
        iconProp: openIcon,
        defaultIcon: defaultOpenIcon,
        outerClassName: styles['open-icon'],
    });
    function handleMenuToggle() {
        setMenuOpen((cur) => !cur);
    }
    return (React.createElement(ErrorBoundary, { name: 'NavMenuButton' },
        React.createElement("button", { ref: ref, className: classes, type: 'button', "aria-label": ariaLabel, "aria-haspopup": 'true', "aria-expanded": menuOpen, onClick: handleMenuToggle, ...otherProps },
            closeIconRender,
            openIconRender,
            !hideMenuText && (React.createElement("span", { className: styles['menu-text'] }, "Menu")))));
};
export default NavMenuButton;
