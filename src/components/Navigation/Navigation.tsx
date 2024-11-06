import React, { lazy, forwardRef, useMemo, Suspense } from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Navigation.module.css';
import {
	CascadingNavbarProps,
	ComboNavbarProps,
	NavigationProps,
	NavigationVariants,
} from './navigation-types';

/**
 * The Navigation component dynamically renders based on the type of nagivation provided.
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

const Navigation = forwardRef<HTMLDivElement, NavigationProps>(
	function Navigation(
		{
			type = NavigationVariants.cascading,
			navLists,
			logoLink,
			logoLabel,
			logoAsset,
			socialMedia,
			ctaChildrenMobileHeader,
			ctaChildrenMobileFooter,
			headerWidgetsDesktop,
			searchInputRef,
			className = '',
			headerAttributesExtra,
			...args
		},
		ref,
	) {
		const classNames = ['navigation', type];
		if (type === NavigationVariants.cascading) {
			if ((args as CascadingNavbarProps)?.showSecondaryNav) {
				classNames.push('show-secondary');
			} else {
				classNames.push('primary-only');
			}
		}

		const classes = getClasses({
			classes: [...classNames, ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const CascadingNavbar = lazy(
			() => import('./variants/CascadingNavbar'),
		);
		const ComboNavbar = lazy(
			() => import('./variants/ComboNavbar'),
		);

		const NavComponent = useMemo(() => {
			switch (type) {
				case NavigationVariants.cascading:
					// eslint-disable-next-line no-case-declarations
					const {
						showSecondaryNav = true,
						positionCascadingRightmostDropdownsOnLeft = true,
						mobileNavMenuAriaLabel,
						mobileNavMenuCloseIcon,
						mobileNavHideMenuText,
						mobileNavMenuOpenIcon,
						mobileSearchLabel = 'Search',
						mobileSearchName = 'mobile-nav-search',
						mobileSearchHint,
						mobileSearchLabelHidden = true,
						mobileSearchPlaceholder = 'Search...',
					} = args as CascadingNavbarProps;

					return (
						<CascadingNavbar
							logoLink={logoLink}
							logoLabel={logoLabel}
							logoAsset={logoAsset}
							navLists={navLists}
							showSecondaryNav={showSecondaryNav}
							positionCascadingRightmostDropdownsOnLeft={
								positionCascadingRightmostDropdownsOnLeft
							}
							socialMedia={socialMedia}
							ctaChildrenMobileHeader={
								ctaChildrenMobileHeader
							}
							ctaChildrenMobileFooter={
								ctaChildrenMobileFooter
							}
							headerWidgetsDesktop={headerWidgetsDesktop}
							mobileNavMenuAriaLabel={
								mobileNavMenuAriaLabel
							}
							mobileNavMenuCloseIcon={
								mobileNavMenuCloseIcon
							}
							mobileNavHideMenuText={
								mobileNavHideMenuText
							}
							mobileNavMenuOpenIcon={
								mobileNavMenuOpenIcon
							}
							searchInputRef={searchInputRef}
							mobileSearchLabel={mobileSearchLabel}
							mobileSearchName={mobileSearchName}
							mobileSearchHint={mobileSearchHint}
							mobileSearchLabelHidden={
								mobileSearchLabelHidden
							}
							mobileSearchPlaceholder={
								mobileSearchPlaceholder
							}
						/>
					);
				case NavigationVariants.combo:
					// eslint-disable-next-line no-case-declarations
					const {
						shortcutLinks,
						navMenuAriaLabel,
						navMenuCloseIcon,
						navHideMenuText,
						navMenuOpenIcon,
						menuCallouts,
						searchLabel = 'Search',
						searchName = 'mobile-nav-search',
						searchHint,
						searchLabelHidden = true,
						searchPlaceholder = 'Search...',
					} = args as ComboNavbarProps;

					return (
						<ComboNavbar
							logoLink={logoLink}
							logoLabel={logoLabel}
							logoAsset={logoAsset}
							navLists={navLists}
							shortcutLinks={shortcutLinks}
							socialMedia={socialMedia}
							ctaChildrenMobileHeader={
								ctaChildrenMobileHeader
							}
							ctaChildrenMobileFooter={
								ctaChildrenMobileFooter
							}
							headerWidgetsDesktop={headerWidgetsDesktop}
							navMenuAriaLabel={navMenuAriaLabel}
							navMenuCloseIcon={navMenuCloseIcon}
							navHideMenuText={navHideMenuText}
							navMenuOpenIcon={navMenuOpenIcon}
							menuCallouts={menuCallouts}
							searchInputRef={searchInputRef}
							searchLabel={searchLabel}
							searchName={searchName}
							searchHint={searchHint}
							searchLabelHidden={searchLabelHidden}
							searchPlaceholder={searchPlaceholder}
						/>
					);
				default:
					return null;
			}
		}, [
			CascadingNavbar,
			ComboNavbar,
			type,
			navLists,
			socialMedia,
			ctaChildrenMobileHeader,
			ctaChildrenMobileFooter,
			headerWidgetsDesktop,
			logoAsset,
			logoLabel,
			logoLink,
			searchInputRef,
			args,
		]);

		return (
			<ErrorBoundary name='Navigation'>
				<div
					{...headerAttributesExtra}
					className={classes}
					ref={ref}
				>
					{NavComponent ? (
						<Suspense fallback={<div />}>
							{NavComponent}
						</Suspense>
					) : (
						<div>No navigation type found</div>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default Navigation;
