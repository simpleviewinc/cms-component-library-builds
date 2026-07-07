import React, { useRef, useEffect } from 'react';
import { faCirclePlus } from '@fortawesome/pro-solid-svg-icons';
import { faCircleMinus } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import Icon from '../Icon';
import styles from './NavItem.module.css';
/**
 * The Nav Item component renders list items for various site navigations.
 */
const NavItem = ({ data, depth, href, section, openDropdowns = null, toggleDropdownOpen = () => { }, setOpenDropdowns = () => { }, useDropdownHeightTransitions = true, openIcon = {
    def: faCirclePlus,
    iconSize: 'md',
}, closeIcon = {
    def: faCircleMinus,
    iconSize: 'md',
}, openIconInsideDropdownMenus = undefined, closeIconInsideDropdownMenus = undefined, revealDropdownsOnHover = false, positionDropdownsLeft = false, target = undefined, shownChildren = undefined, isLazyLoaded = false, isShown = true, className = '', ...args }) => {
    const ariaLabel = args === null || args === void 0 ? void 0 : args['aria-label'];
    const otherProps = { ...args };
    delete otherProps['aria-label'];
    const thisAndAllDescendantIDs = (() => {
        const returnArray = [data.id];
        if (!shownChildren)
            return returnArray;
        let children = shownChildren;
        while (children.length) {
            const currentChildren = children;
            currentChildren.forEach((child) => returnArray.push(child === null || child === void 0 ? void 0 : child.data.id));
            children = (() => {
                const c = [];
                currentChildren.forEach((child) => {
                    if (child.shownChildren)
                        c.push(...child.shownChildren);
                });
                return c;
            })();
        }
        return returnArray.filter((item) => item);
    })();
    const dropdownOpen = openDropdowns === null || openDropdowns === void 0 ? void 0 : openDropdowns.some((dd) => dd === data.id);
    const actualDepth = depth !== null && depth !== void 0 ? depth : 1;
    const dropdownRef = useRef(null);
    const dropdownInnerRef = useRef(null);
    const classes = getClasses({
        classes: [
            'nav-item',
            `level-${depth}`,
            section || '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const navItemControlClasses = getClasses({
        classes: [
            'nav-item-control',
            `level-${depth}`,
            section || '',
            dropdownOpen ? 'dropdown-open' : '',
        ],
        cssModules: [styles],
    });
    const navLinkClasses = getClasses({
        classes: ['nav-link', `level-${depth}`],
        cssModules: [styles],
    });
    const dropdownMenuClasses = getClasses({
        classes: [
            'dropdown-menu',
            !useDropdownHeightTransitions ? 'no-height-transition' : '',
            !useDropdownHeightTransitions && dropdownOpen ? 'open' : '',
            revealDropdownsOnHover && positionDropdownsLeft
                ? 'position-left'
                : '',
            `level-${depth}`,
        ],
        cssModules: [styles],
    });
    const dropdownInnerClasses = getClasses({
        classes: ['dropdown-inner', `level-${depth}`],
        cssModules: [styles],
    });
    const dropdownToggleClasses = getClasses({
        classes: [
            'dropdown-toggle',
            `level-${depth}`,
            dropdownOpen ? 'active' : '',
        ],
        cssModules: [styles],
    });
    function handleToggleKeydown(event) {
        if ((event.key === 'ArrowUp' || event.key === 'Escape') &&
            dropdownOpen) {
            event.preventDefault();
            toggleDropdownOpen(actualDepth === 1 ? thisAndAllDescendantIDs : [data.id], actualDepth);
        }
        if (event.key === 'ArrowDown' && !dropdownOpen) {
            event.preventDefault();
            toggleDropdownOpen([data.id], actualDepth);
        }
    }
    function handleToggleClick() {
        const ids = actualDepth === 1 && dropdownOpen
            ? thisAndAllDescendantIDs
            : [data.id];
        toggleDropdownOpen(ids, actualDepth);
    }
    function handleNavItemHover() {
        if (!revealDropdownsOnHover)
            return;
        toggleDropdownOpen([data.id], actualDepth);
    }
    /*
        dropdown height transitions
        have to handle these in an effect so that dropdown heights are continuously adjusted as nested dropdowns are opened
    */
    useEffect(() => {
        const dropdown = dropdownRef === null || dropdownRef === void 0 ? void 0 : dropdownRef.current;
        const dropdownInner = dropdownInnerRef === null || dropdownInnerRef === void 0 ? void 0 : dropdownInnerRef.current;
        if (!dropdown ||
            !dropdownInner ||
            !useDropdownHeightTransitions)
            return () => { };
        function handleDropdownTransitionEnd() {
            if (!dropdown || !dropdownOpen)
                return;
            dropdown.classList.add(styles.opened);
            dropdown.style.height = '';
        }
        dropdown === null || dropdown === void 0 ? void 0 : dropdown.addEventListener('transitionend', handleDropdownTransitionEnd);
        if (dropdownOpen) {
            dropdown.style.height = `${dropdownInner === null || dropdownInner === void 0 ? void 0 : dropdownInner.offsetHeight}px`;
            dropdown.classList.add(styles.open, 'open');
        }
        else {
            dropdown.style.height = `${dropdown.offsetHeight}px`;
            dropdown.classList.remove(styles.opened, 'opened');
            setTimeout(() => {
                dropdown.style.height = '';
                dropdown.classList.remove(styles.open, 'open');
            }, 50);
        }
        return () => {
            dropdown === null || dropdown === void 0 ? void 0 : dropdown.removeEventListener('transitionend', handleDropdownTransitionEnd);
        };
    }, [dropdownOpen, useDropdownHeightTransitions]);
    /*
        Close if parent is closed
    */
    useEffect(() => {
        if (!!dropdownOpen && data.parent_id) {
            if (!(openDropdowns === null || openDropdowns === void 0 ? void 0 : openDropdowns.includes(data.parent_id))) {
                toggleDropdownOpen([data.id], actualDepth);
            }
        }
    }, [
        data,
        dropdownOpen,
        openDropdowns,
        actualDepth,
        toggleDropdownOpen,
    ]);
    return (React.createElement(ErrorBoundary, { name: 'NavItem' },
        React.createElement("li", { className: classes, "data-level": depth, "data-lazy-loaded": isLazyLoaded, "data-is-shown": isShown, onMouseEnter: handleNavItemHover, onMouseLeave: handleNavItemHover, ...otherProps },
            React.createElement("div", { className: navItemControlClasses },
                React.createElement(Link, { className: navLinkClasses, to: {
                        url: href,
                        target,
                    } }, data.title),
                !!(shownChildren === null || shownChildren === void 0 ? void 0 : shownChildren.length) && (React.createElement("button", { className: dropdownToggleClasses, "aria-label": ariaLabel ||
                        `${dropdownOpen ? 'close' : 'open'} submenu`, "aria-haspopup": 'true', "aria-expanded": dropdownOpen ? 'true' : 'false', "aria-controls": `dropdown-${data.id}`, onClick: handleToggleClick, onKeyDown: handleToggleKeydown },
                    React.createElement(Icon, { className: `${styles['open-icon']} open-icon`, ...openIcon, widthType: 'inherit', "aria-hidden": 'true' }),
                    React.createElement(Icon, { className: `${styles['close-icon']} close-icon`, ...closeIcon, widthType: 'inherit', "aria-hidden": 'true' })))),
            !!(shownChildren === null || shownChildren === void 0 ? void 0 : shownChildren.length) && (React.createElement("div", { ref: dropdownRef, className: dropdownMenuClasses, id: `dropdown-${data.id}`, "data-level": depth },
                React.createElement("ul", { ref: dropdownInnerRef, className: dropdownInnerClasses }, shownChildren.map((child) => {
                    return (React.createElement(NavItem, { key: child.data.id, openIcon: openIconInsideDropdownMenus ||
                            openIcon, closeIcon: closeIconInsideDropdownMenus ||
                            closeIcon, openDropdowns: openDropdowns, toggleDropdownOpen: toggleDropdownOpen, setOpenDropdowns: setOpenDropdowns, useDropdownHeightTransitions: useDropdownHeightTransitions, revealDropdownsOnHover: revealDropdownsOnHover, positionDropdownsLeft: positionDropdownsLeft, ...child }));
                })))))));
};
export default NavItem;
