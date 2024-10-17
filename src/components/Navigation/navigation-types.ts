import React from 'react';
import { SVComponent } from '../../types/shared';
import { SocialMediaLinkType } from '../../types/data-types';
import { CascadingNavigationProps } from '../CascadingNavigation';
import { NavListType } from '../../types/navigation/NavigationType';
import { NavMenuButtonProps } from '../NavMenuButton';
import { SearchInputProps } from '../SearchInput';
import { NavigationSearchProps } from '../NavigationSearch';
import { MobileNavigationProps } from '../MobileNavigation';
import { NavLogoProps } from '../NavLogo';
import { LinkAsset } from '../Link';

export enum NavigationVariants {
	cascading = 'cascading',
	combo = 'combo',
}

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

export type NavigationProps = {
	/**
	 * Sets the nav type to display.
	 */
	type: NavigationVariants;
	/**
	 * Extra HTML attributes to add to the header div
	 */
	headerAttributesExtra?: Omit<
		React.HTMLAttributes<HTMLDivElement>,
		'className' | 'style'
	>;
} & NonNullable<CascadingNavbarProps | ComboNavbarProps> &
	SVComponent;

export type CascadingNavbarProps = {
	/**
	 * An object with nav items and their descendants. `items` are structured by the `useBuildNavTree` hook
	 */
	navLists: NavListType[];
	/**
	 * Show or hide a secondary nav.
	 */
	showSecondaryNav?: boolean;
	/**
	 * For Cascading variant only. If this is set to `true`, the final three nav items' dropdown menus at depth 2 or greater will be positioned left instead of right. This will have no effect if there are only three or fewer nav items.
	 */
	positionCascadingRightmostDropdownsOnLeft?: CascadingNavigationProps['positionRightmostDropdownsOnLeft'];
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
	mobileNavMenuOpenIcon?: NavMenuButtonProps['openIcon'];
	/**
	 * A custom icon for when the `menuOpen` state is `true`
	 */
	mobileNavMenuCloseIcon?: NavMenuButtonProps['closeIcon'];
	/**
	 * Option to show or hide the "Menu" text
	 */
	mobileNavHideMenuText?: NavMenuButtonProps['hideMenuText'];
	/**
	 * Aria label attribute for screen readers
	 */
	mobileNavMenuAriaLabel?: NavMenuButtonProps['aria-label'];
	/**
	 * Option to use a custom "open" icon for the dropdown toggle
	 */
	mobileNavItemOpenIcon?: MobileNavigationProps['openIcon'];
	/**
	 * Option to use a custom "close" icon for the dropdown toggle
	 */
	mobileNavItemCloseIcon?: MobileNavigationProps['closeIcon'];
	/**
	 * Label for the input field
	 */
	mobileSearchLabel?: SearchInputProps['label'];
	/**
	 * Programmatic name of the input field
	 */
	mobileSearchName?: SearchInputProps['name'];
	/**
	 * Placeholder text for the input field
	 */
	mobileSearchPlaceholder?: SearchInputProps['placeholder'];
	/**
	 * The hint text displayed below the input field
	 */
	mobileSearchHint?: SearchInputProps['hint'];
	/**
	 * The option to hide or display the label visually. The label content will still be present for screen readers while the label is hidden.
	 */
	mobileSearchLabelHidden?: SearchInputProps['labelHidden'];
} & NavigationSearchProps;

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
	searchLabel?: SearchInputProps['label'];
	/**
	 * Programmatic name of the input field
	 */
	searchName?: SearchInputProps['name'];
	/**
	 * Placeholder text for the input field
	 */
	searchPlaceholder?: SearchInputProps['placeholder'];
	/**
	 * The hint text displayed below the input field
	 */
	searchHint?: SearchInputProps['hint'];
	/**
	 * The option to hide or display the label visually. The label content will still be present for screen readers while the label is hidden.
	 */
	searchLabelHidden?: SearchInputProps['labelHidden'];
} & NavigationSearchProps;
