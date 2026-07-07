import React, { useEffect } from 'react';
import { faAngleDown, faAngleRight, faAngleUp, } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { useDropdownToggle } from '../../hooks';
import NavItem from '../NavItem';
import styles from './CascadingNavigation.module.css';
/**
 * The Cascading Navigation component provides a tree of navigation items with dropdown menus that appear on hover
 */
const CascadingNavigation = ({ navList, positionRightmostDropdownsOnLeft = true, className = '', ref, ...otherProps }) => {
    const navID = `cascading-nav-${navList.id}`;
    const { openDropdowns, handleToggleDropdown, setOpenDropdowns } = useDropdownToggle();
    const classes = getClasses({
        classes: [
            'cascading-nav',
            navList.type || 'primary',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    /*
        Check if the navigation has focus
        If it no longer does, close all dropdowns
    */
    useEffect(() => {
        function handleNavUnfocus(event) {
            const target = event.target;
            if (!target.closest(`#${navID}`))
                setOpenDropdowns(null);
        }
        function handleDocumentUnfocus() {
            setTimeout(() => {
                if (!document.hasFocus())
                    setOpenDropdowns(null);
            }, 1000);
        }
        document.addEventListener('focusin', handleNavUnfocus);
        document.addEventListener('focusout', handleDocumentUnfocus);
        return () => {
            document.removeEventListener('focusin', handleNavUnfocus);
            document.removeEventListener('focusout', handleDocumentUnfocus);
        };
    }, [navID, setOpenDropdowns]);
    return (React.createElement(ErrorBoundary, { name: 'CascadingNavigation' },
        React.createElement("nav", { ref: ref, id: navID, className: classes, ...otherProps },
            React.createElement("ul", { className: `${styles['nav-list']} nav-list` }, navList.items.map((item, index) => {
                const positionLeft = positionRightmostDropdownsOnLeft &&
                    navList.items.length > 3 &&
                    navList.items.length - index <= 3;
                return (React.createElement(NavItem, { key: item.data.id, openDropdowns: openDropdowns, toggleDropdownOpen: handleToggleDropdown, setOpenDropdowns: setOpenDropdowns, useDropdownHeightTransitions: false, openIcon: {
                        def: faAngleDown,
                        iconSize: 'md',
                    }, closeIcon: {
                        def: faAngleUp,
                        iconSize: 'md',
                    }, openIconInsideDropdownMenus: {
                        def: faAngleRight,
                        iconSize: 'sm',
                    }, closeIconInsideDropdownMenus: {
                        def: faAngleRight,
                        iconSize: 'sm',
                    }, revealDropdownsOnHover: true, positionDropdownsLeft: positionLeft, ...item }));
            })))));
};
export default CascadingNavigation;
