import React, { forwardRef, useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import { type SVComponent } from '../../types/shared';
import { type NavListType } from '../../types/navigation/NavigationType';
import CascadingNavigation, {
	type CascadingNavigationProps,
} from '../CascadingNavigation';
import { type SocialMediaLinkType } from '../../types/data-types';
import NavLogo, { type NavLogoProps } from '../NavLogo';
import NavMenuButton, {
	type NavMenuButtonProps,
} from '../NavMenuButton';
import MobileNavigation, {
	type MobileNavigationProps,
} from '../MobileNavigation';
import SearchInput, { type SearchInputProps } from '../SearchInput';
import { type NavigationSearchProps } from '../NavigationSearch';
import SocialIconContainer from '../SocialIconContainer';
import SocialIcon from '../SocialIcon';
import { SocialTypes } from '../SocialIcon/SocialIcon';
import NavCallsToAction from '../NavCallsToAction';
import styles from './CascadingNavbar.module.css';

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
} & SVComponent &
	NavigationSearchProps;

/**
 * The CascadingNavbar component is a navigation bar with a primary and secondary navigation.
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

const CascadingNavbar = forwardRef<
	HTMLDivElement,
	CascadingNavbarProps
>(function CascadingNavbar(
	{
		navLists,
		showSecondaryNav,
		positionCascadingRightmostDropdownsOnLeft = true,
		socialMedia,
		ctaChildrenMobileHeader,
		ctaChildrenMobileFooter,
		headerWidgetsDesktop,
		searchInputRef,
		logoAsset,
		logoLink,
		logoLabel,
		mobileNavItemCloseIcon,
		mobileNavItemOpenIcon,
		mobileNavHideMenuText,
		mobileNavMenuAriaLabel,
		mobileNavMenuCloseIcon,
		mobileNavMenuOpenIcon,
		mobileSearchLabel = 'Search',
		mobileSearchName = 'mobile-nav-search',
		mobileSearchHint,
		mobileSearchLabelHidden = true,
		mobileSearchPlaceholder = 'Search...',
		className = '',
		...args
	},
	ref,
) {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const classNames = ['navbar', 'cascading-navbar', 'cascading'];
	if (showSecondaryNav) {
		classNames.push('show-secondary');
	} else {
		classNames.push('primary-only');
	}

	const classes = getClasses({
		classes: [
			...classNames,
			mobileMenuOpen ? 'open' : 'closed',
			showSecondaryNav ? 'show-secondary' : 'primary-only',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	let primaryNav: NavListType | undefined;
	let secondaryNav: NavListType | undefined;
	navLists.forEach((list) => {
		if (list.type === 'secondary') {
			secondaryNav = list;
		}
		if (list.type === 'primary' || list.type === undefined) {
			primaryNav = list;
		}
	});
	let mobileNav = navLists;
	if (!showSecondaryNav && primaryNav) {
		mobileNav = [primaryNav];
	}

	const SocialsContainer = (
		<SocialIconContainer className={styles.socials}>
			{socialMedia?.map((icon) => (
				<li
					key={icon.social_network}
					className={styles.social}
				>
					<SocialIcon
						socialName={
							icon.social_network as keyof typeof SocialTypes
						}
						sizeVariant='sm'
						link={icon.link}
					/>
				</li>
			))}
		</SocialIconContainer>
	);

	return (
		<ErrorBoundary name='Cascading Navbar'>
			<div
				{...args}
				className={classes}
				ref={ref}
			>
				<div className={styles.desktop}>
					<div className={styles.logo}>
						<NavLogo
							asset={logoAsset}
							label={logoLabel}
							link={logoLink}
						/>
					</div>
					<div className={styles['desktop-nav-wrapper']}>
						{primaryNav !== undefined && (
							<div className={styles['primary-wrapper']}>
								<CascadingNavigation
									aria-label='Primary Navigation'
									navList={primaryNav}
									positionRightmostDropdownsOnLeft={
										positionCascadingRightmostDropdownsOnLeft
									}
								/>
								<NavCallsToAction>
									{headerWidgetsDesktop}
								</NavCallsToAction>
							</div>
						)}
						{secondaryNav !== undefined &&
							showSecondaryNav && (
								<div
									className={
										styles['secondary-wrapper']
									}
								>
									<CascadingNavigation
										aria-label='Secondary Navigation'
										navList={secondaryNav}
										positionRightmostDropdownsOnLeft={
											positionCascadingRightmostDropdownsOnLeft
										}
									/>
									{SocialsContainer}
								</div>
							)}
					</div>
				</div>
				<div className={styles['mobile-tablet']}>
					<div className={styles['mobile-nav-header']}>
						<div className={styles['mobile-logo']}>
							<NavLogo
								asset={logoAsset}
								label={logoLabel}
								link={logoLink}
							/>
						</div>
						<div className={styles['mobile-cta']}>
							<NavCallsToAction>
								{ctaChildrenMobileHeader}
							</NavCallsToAction>
							<NavMenuButton
								className={styles['mobile-nav-menu']}
								menuOpen={mobileMenuOpen}
								setMenuOpen={setMobileMenuOpen}
								hideMenuText={mobileNavHideMenuText}
								aria-label={mobileNavMenuAriaLabel}
								openIcon={mobileNavMenuOpenIcon}
								closeIcon={mobileNavMenuCloseIcon}
							/>
						</div>
					</div>
					{mobileMenuOpen && (
						<div className={styles['mobile-nav-wrapper']}>
							<div className={styles['mobile-nav-body']}>
								<SearchInput
									className={styles['search-input']}
									ref={searchInputRef}
									label={mobileSearchLabel}
									name={mobileSearchName}
									placeholder={
										mobileSearchPlaceholder
									}
									hint={mobileSearchHint}
									labelHidden={
										mobileSearchLabelHidden
									}
								/>
								<MobileNavigation
									navLists={mobileNav}
									navOpen={mobileMenuOpen}
									openIcon={mobileNavItemOpenIcon}
									closeIcon={mobileNavItemCloseIcon}
								/>
							</div>
							<div
								className={styles['mobile-nav-footer']}
							>
								{SocialsContainer}
								<div className={styles['mobile-cta']}>
									{ctaChildrenMobileFooter}
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</ErrorBoundary>
	);
});

export default CascadingNavbar;
