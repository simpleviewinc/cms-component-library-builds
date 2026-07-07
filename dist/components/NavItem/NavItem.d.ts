import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { NavTreeType } from '../../types/navigation/NavigationType';
import { IconProps } from '../Icon';
export type NavItemIconType = {
    def: IconProps['def'];
    iconSize?: IconProps['iconSize'];
    customSize?: IconProps['customSize'];
};
export type NavItemType = NavTreeType & {
    /**
     * IDs of the open dropdowns, if there are any
     */
    openDropdowns?: string[] | null;
    /**
     * Function to toggle the open dropdowns
     */
    toggleDropdownOpen?: (ids: string[], depth: number) => void;
    /**
     * Function to manually set the open dropdowns. This is required if `revealDropdownsOnHover` is `true`
     */
    setOpenDropdowns?: React.Dispatch<React.SetStateAction<string[] | null>>;
    /**
     * Option to use height transitions when revealing dropdown menus
     */
    useDropdownHeightTransitions?: boolean;
    /**
     * Option to use a custom "open" icon for the dropdown toggle buttons
     */
    openIcon?: NavItemIconType;
    /**
     * Option to use a custom "close" icon for the dropdown toggle buttons
     */
    closeIcon?: NavItemIconType;
    /**
     * Option to use a different "open" icon for dropdown toggle buttons inside dropdown menus
     */
    openIconInsideDropdownMenus?: NavItemIconType;
    /**
     * Option to use a different "close" icon for dropdown toggle buttons inside dropdown menus
     */
    closeIconInsideDropdownMenus?: NavItemIconType;
    /**
     * Option to make dropdown menus appear on hover
     */
    revealDropdownsOnHover?: boolean;
    /**
     * Option to make dropdowns of depth 2 or greater appear to the left instead of the right if `revealDropdownsOnHover` is `true`
     */
    positionDropdownsLeft?: boolean;
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
};
export type NavItemProps = NavItemType & SVComponentWithRef<'li'>;
export type NavItemControlProps = NavItemType & SVComponentWithRef;
export type DropdownMenuProps = Omit<NavItemType, 'href' | 'section'> & SVComponentWithRef;
/**
 * The Nav Item component renders list items for various site navigations.
 */
declare const NavItem: ({ data, depth, href, section, openDropdowns, toggleDropdownOpen, setOpenDropdowns, useDropdownHeightTransitions, openIcon, closeIcon, openIconInsideDropdownMenus, closeIconInsideDropdownMenus, revealDropdownsOnHover, positionDropdownsLeft, target, shownChildren, isLazyLoaded, isShown, className, ...args }: NavItemProps) => React.JSX.Element;
export default NavItem;
