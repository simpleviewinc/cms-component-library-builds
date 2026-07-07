import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { NavListType } from '../../types/navigation/NavigationType';
export type CascadingNavigationProps = {
    /**
     * An object with nav items and their descendants. `items` are structured by the `useBuildNavTree` hook
     */
    navList: NavListType;
    /**
     * If this is set to `true`, the final three nav items' dropdown menus at depth 2 or greater will be positioned left instead of right. This will have no effect if there are only three or fewer nav items.
     */
    positionRightmostDropdownsOnLeft?: boolean;
} & SVComponentWithRef<'nav'>;
/**
 * The Cascading Navigation component provides a tree of navigation items with dropdown menus that appear on hover
 */
declare const CascadingNavigation: ({ navList, positionRightmostDropdownsOnLeft, className, ref, ...otherProps }: CascadingNavigationProps) => React.JSX.Element;
export default CascadingNavigation;
