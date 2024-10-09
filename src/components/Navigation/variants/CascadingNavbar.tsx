import React, { forwardRef, useState } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { NavListType } from '../../../types/navigation/NavigationType';
import { CascadingNavbarProps } from '../navigation-types';
import { SocialTypes } from '../../SocialIcon/SocialIcon';
import CascadingNavigation from '../../CascadingNavigation';
import MobileNavigation from '../../MobileNavigation';
import SocialIconContainer from '../../SocialIconContainer';
import NavCallsToAction from '../../NavCallsToAction';
import NavLogo from '../../NavLogo';
import SocialIcon from '../../SocialIcon';
import NavMenuButton from '../../NavMenuButton';
import SearchInput from '../../SearchInput';
import ErrorBoundary from '../../ErrorBoundary';
import styles from './CascadingNavbar.module.css';

/**
 * The Cascading Navbar component provides a tree of navigation items with dropdown menus that appear on hover
 * -`.hide-on-mobile` class applied to children will be hidden from mobile view
 * -`.hide-on-tablet` class applied to children will be hidden from tablet view
 * -`.hide-on-desktop` class applied to children will be hidden from desktop view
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
		ctaChildrenDesktop,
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
		...otherProps
	},
	ref,
) {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const classes = getClasses({
		classes: [
			'cascading-navbar',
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
				className={classes}
				ref={ref}
				{...otherProps}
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
									navList={primaryNav}
									positionRightmostDropdownsOnLeft={
										positionCascadingRightmostDropdownsOnLeft
									}
								/>
								<NavCallsToAction>
									{ctaChildrenDesktop}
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
