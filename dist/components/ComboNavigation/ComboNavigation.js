import React, { useEffect } from 'react';
import { faCirclePlus } from '@fortawesome/pro-solid-svg-icons';
import { faCircleMinus } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import NavItem from '../NavItem';
import { useDropdownToggle } from '../../hooks';
import styles from './ComboNavigation.module.css';
/**
 * The Combo Navigation component provides a tree of navigation items for a desktop navigation
 */
const ComboNavigation = ({ navLists, openIcon = {
    def: faCirclePlus,
    iconSize: 'lg',
}, closeIcon = {
    def: faCircleMinus,
    iconSize: 'lg',
}, navOpen = true, className = '', ref, ...otherProps }) => {
    const { openDropdowns, handleToggleDropdown, setOpenDropdowns } = useDropdownToggle();
    const classes = getClasses({
        classes: ['combo-nav', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    useEffect(() => {
        if (!navOpen)
            setOpenDropdowns(null);
    }, [navOpen, setOpenDropdowns]);
    return (React.createElement(ErrorBoundary, { name: 'ComboNavigation' },
        React.createElement("nav", { ref: ref, className: classes, ...otherProps },
            React.createElement("div", { className: styles['combo-nav-inner'] }, navLists.map((list) => {
                const listClasses = getClasses({
                    classes: [
                        'nav-list',
                        list.type || 'primary',
                    ],
                    cssModules: [styles],
                });
                return (React.createElement("ul", { key: list.id, className: listClasses }, list.items.map((item) => {
                    return (React.createElement(NavItem, { key: item.data.id, openIcon: openIcon, closeIcon: closeIcon, openDropdowns: openDropdowns, toggleDropdownOpen: handleToggleDropdown, ...item }));
                })));
            })))));
};
export default ComboNavigation;
