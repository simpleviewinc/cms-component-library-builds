import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { NavListType } from '../../types/navigation/NavigationType';
import { NavItemIconType } from '../NavItem';
export type MobileNavigationProps = {
    /**
     * A tree of nav items and their descendants. `items` are structured by the `useBuildNavTree` hook
     */
    navLists: NavListType[];
    /**
     * State variable which tells whether the site navigation is open or closed. When this changes to `false`, all dropdown menus are automatically closed.
     */
    navOpen?: boolean;
    /**
     * Option to use a custom "open" icon for the dropdown toggle
     */
    openIcon?: NavItemIconType;
    /**
     * Option to use a custom "close" icon for the dropdown toggle
     */
    closeIcon?: NavItemIconType;
} & SVComponentWithRef<'nav'>;
/**
 * The Mobile Navigation component renders a tree of navigation items for mobile and tablet navigations
 */
declare const MobileNavigation: ({ navLists, navOpen, openIcon, closeIcon, className, ref, ...otherProps }: MobileNavigationProps) => React.JSX.Element;
export default MobileNavigation;
