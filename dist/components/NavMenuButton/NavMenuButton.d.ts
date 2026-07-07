import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { IconProps } from '../Icon';
export type NavMenuIconProps = Omit<IconProps, 'iconSize' | 'customSize' | 'widthType'>;
export type NavMenuButtonIconType = React.ReactNode | NavMenuIconProps;
export type NavMenuButtonProps = {
    /**
     * State variable which determines whether the menu is open
     */
    menuOpen: boolean;
    /**
     * State-setting function for the `menuOpen` state variable
     */
    setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
    /**
     * A custom icon for when the `menuOpen` state is `false`
     */
    openIcon?: NavMenuButtonIconType;
    /**
     * A custom icon for when the `menuOpen` state is `true`
     */
    closeIcon?: NavMenuButtonIconType;
    /**
     * Option to show or hide the "Menu" text
     */
    hideMenuText?: boolean;
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
} & SVComponentWithRef<'button'>;
/**
 * The nav menu button is used primarily to open and close the site's main takeover navigation.
 */
declare const NavMenuButton: ({ menuOpen, setMenuOpen, openIcon, closeIcon, hideMenuText, className, "aria-label": ariaLabel, ref, ...otherProps }: NavMenuButtonProps) => React.JSX.Element;
export default NavMenuButton;
