import React from 'react';
import { type LinkAsset } from '../Link';
import { type NavListType } from '../../types/navigation/NavigationType';
import { type SocialMediaLinkType } from '../../types/data-types';
import { type NavMenuButtonProps } from '../NavMenuButton';
import { type MobileNavigationProps } from '../MobileNavigation';
import { type SVComponentWithRef } from '../../types/shared';
import { type NavLogoProps } from '../NavLogo';
export type NavigationShortcutLink = {
    /**
     * The URL to link to
     */
    link: LinkAsset;
    /**
     * The title to display
     */
    title: string;
};
export type ComboNavbarProps = {
    /**
     * An object with nav items and their descendants. `items` are structured by the `useBuildNavTree` hook
     */
    navLists: NavListType[];
    /**
     * Array of shortcut links to display on the desktop view
     */
    shortcutLinks?: NavigationShortcutLink[];
    /**
     * Array of social media icons to render.
     */
    socialMedia?: SocialMediaLinkType[];
    /**
     * CTA buttons to render in navbar for non desktop view (mobile and tablet).
     */
    ctaChildrenMobileHeader?: React.ReactNode;
    /**
     * CTA buttons to render at the bottom of the open navbar for non desktop view (mobile and tablet).
     */
    ctaChildrenMobileFooter?: React.ReactNode;
    /**
     * Header widgets to render in navbar for desktop view.
     */
    headerWidgetsDesktop?: React.ReactNode;
    /**
     * Calls to action buttons to render in menu for desktop view.
     */
    menuCallouts?: React.ReactNode;
    /**
     * Sets the logo image, accepts either `ImageProps` or a React node for an SVG image
     */
    logoAsset?: NavLogoProps['asset'];
    /**
     * Defaults to "Go to homepage", the label for the logo image link
     */
    logoLabel?: NavLogoProps['label'];
    /**
     * Defaults to `/`, where to link when logo is clicked
     */
    logoLink?: NavLogoProps['link'];
    /**
     * A custom icon for when the `menuOpen` state is `false`
     */
    navMenuOpenIcon?: NavMenuButtonProps['openIcon'];
    /**
     * A custom icon for when the `menuOpen` state is `true`
     */
    navMenuCloseIcon?: NavMenuButtonProps['closeIcon'];
    /**
     * Option to show or hide the "Menu" text
     */
    navHideMenuText?: NavMenuButtonProps['hideMenuText'];
    /**
     * Aria label attribute for screen readers
     */
    navMenuAriaLabel?: NavMenuButtonProps['aria-label'];
    /**
     * Option to use a custom "open" icon for the dropdown toggle
     */
    navItemOpenIcon?: MobileNavigationProps['openIcon'];
    /**
     * Option to use a custom "close" icon for the dropdown toggle
     */
    navItemCloseIcon?: MobileNavigationProps['closeIcon'];
    /**
     * Label for the input field
     */
    searchElement?: React.ReactNode;
} & SVComponentWithRef;
/**
 * The ComboNavbar component displays a header with a combo navigation system
 *
 * The following classes and CSS variables can be utilized for conditional rendering / to override default styles:
 * - `.hide-on-mobile` class applied to children will be hidden from mobile view
 * - `.hide-on-tablet` class applied to children will be hidden from tablet view
 * - `.hide-on-desktop` class applied to children will be hidden from desktop view
 * - `--logo-max-width`: Allows the max-width of the logo to be set.
 * - `--nav-horizontal-spacing-override`: Adjusts the spacing on the left and right of the nav bar and nav items.
 * - `--nav-banner-bg-color`: Adjusts any background color that does not already have a bg color in desktop navbar.
 * - `--primary-nav-bg-color-override`: Adjusts the primary nav background color on desktop.
 * - `--secondary-nav-bg-color-override`: Adjusts the secondary nav background color on desktop.
 * - `--mobile-nav-bg-color`: Adjusts any background color that does not already have a bg color in the open mobile nav view.
 * - `--mobile-nav-banner-bg-color`: Adjusts background color of the mobile banner/navbar.
 * - `--mobile-nav-cta-footer-bg-color`: Adjusts the color of the cta in the open mobile navigation
 * - `--mobile-nav-search-bg-color`: Adjusts the background color around the mobile search input
 * - `--mobile-nav-search-padding-inline`, `--mobile-nav-search-padding-block`: Adjusts the mobile search input padding.
 */
declare const ComboNavbar: ({ navLists, logoLink, logoLabel, logoAsset, socialMedia, ctaChildrenMobileHeader, ctaChildrenMobileFooter, headerWidgetsDesktop, className, shortcutLinks, navMenuAriaLabel, navMenuCloseIcon, navHideMenuText, navMenuOpenIcon, menuCallouts, searchElement, navItemOpenIcon, navItemCloseIcon, ref, ...args }: ComboNavbarProps) => React.JSX.Element;
export default ComboNavbar;
