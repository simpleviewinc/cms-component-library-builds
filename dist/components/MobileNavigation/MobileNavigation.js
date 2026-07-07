import React, { useEffect } from 'react';
import { faCirclePlus } from '@fortawesome/pro-solid-svg-icons';
import { faCircleMinus } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import NavItem from '../NavItem';
import { useDropdownToggle } from '../../hooks';
import styles from './MobileNavigation.module.css';
/**
 * The Mobile Navigation component renders a tree of navigation items for mobile and tablet navigations
 */
const MobileNavigation = ({ navLists, navOpen = true, openIcon = {
    def: faCirclePlus,
    iconSize: 'lg',
}, closeIcon = {
    def: faCircleMinus,
    iconSize: 'lg',
}, className = '', ref, ...otherProps }) => {
    const { openDropdowns, handleToggleDropdown, setOpenDropdowns } = useDropdownToggle(false);
    const classes = getClasses({
        classes: ['mobile-nav', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    useEffect(() => {
        if (!navOpen)
            setOpenDropdowns(null);
    }, [navOpen, setOpenDropdowns]);
    return (React.createElement(ErrorBoundary, { name: 'MobileNavigation' },
        React.createElement("nav", { ref: ref, className: classes, ...otherProps }, navLists.map((list) => {
            const listClasses = getClasses({
                classes: ['nav-list', list.type || 'primary'],
                cssModules: [styles],
            });
            return (React.createElement("ul", { key: list.id, className: listClasses }, list.items.map((item) => {
                return (React.createElement(NavItem, { key: item.data.id, openIcon: openIcon, closeIcon: closeIcon, openDropdowns: openDropdowns, toggleDropdownOpen: handleToggleDropdown, "aria-label": `Toggle submenu: ${item.data.title}`, ...item }));
            })));
        }))));
};
export default MobileNavigation;
