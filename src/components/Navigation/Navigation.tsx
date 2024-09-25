import React, { lazy, forwardRef, useMemo, Suspense } from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Navigation.module.css';
import {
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
			showSecondaryNav = true,
			positionCascadingRightmostDropdownsOnLeft = true,
			navLists,
			logoLink,
			logoLabel,
			logoAsset,
			socialMedia,
			ctaChildrenMobileHeader,
			ctaChildrenMobileFooter,
			ctaChildrenDesktop,
			searchInputRef,
			mobileNavMenuAriaLabel,
			mobileNavMenuCloseIcon,
			mobileNavHideMenuText,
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
		const classes = getClasses({
			classes: [
				'navigation',
				showSecondaryNav ? 'show-secondary' : 'primary-only',
				type,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const CascadingNavbar = lazy(
			() => import('./variants/CascadingNavbar'),
		);
		// const ComboNavbar = lazy(
		// 	() => import('./variants/ComboNavbar'),
		// );

		const NavComponent = useMemo(() => {
			switch (type) {
				case NavigationVariants.cascading:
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
							ctaChildrenDesktop={ctaChildrenDesktop}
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
				// case NavigationVariants.combo:
				// 	return (
				// 		<ComboNavbar />
				// 	);
				default:
					return null;
			}
		}, [
			CascadingNavbar,
			// ComboNavbar,
			type,
			navLists,
			showSecondaryNav,
			socialMedia,
			positionCascadingRightmostDropdownsOnLeft,
			ctaChildrenMobileHeader,
			ctaChildrenMobileFooter,
			ctaChildrenDesktop,
			logoAsset,
			logoLabel,
			logoLink,
			mobileNavMenuAriaLabel,
			mobileNavMenuCloseIcon,
			mobileNavHideMenuText,
			mobileNavMenuOpenIcon,
			searchInputRef,
			mobileSearchLabel,
			mobileSearchName,
			mobileSearchHint,
			mobileSearchLabelHidden,
			mobileSearchPlaceholder,
		]);

		return (
			<ErrorBoundary name='Navigation'>
				<nav
					className={classes}
					ref={ref}
					{...args}
				>
					{NavComponent ? (
						<Suspense fallback={<div>Loading...</div>}>
							{NavComponent}
						</Suspense>
					) : (
						<div>No navigation type found</div>
					)}
				</nav>
			</ErrorBoundary>
		);
	},
);
export default Navigation;
