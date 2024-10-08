import React, { forwardRef, useState } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { NavListType } from '../../../types/navigation/NavigationType';
import { ComboNavbarProps } from '../navigation-types';
import { SocialTypes } from '../../SocialIcon/SocialIcon';
import MobileNavigation from '../../MobileNavigation';
import SocialIconContainer from '../../SocialIconContainer';
import NavCallsToAction from '../../NavCallsToAction';
import NavLogo from '../../NavLogo';
import SocialIcon from '../../SocialIcon';
import NavMenuButton from '../../NavMenuButton';
import SearchInput from '../../SearchInput';
import ErrorBoundary from '../../ErrorBoundary';
import styles from './ComboNavbar.module.css';

/**
 * The Combo Navbar component displays a header with a combo navigation system
 */
const ComboNavbar = forwardRef<HTMLDivElement, ComboNavbarProps>(
	function ComboNavbar(
		{
			navLists,
			socialMedia,
			ctaChildrenMobileHeader,
			ctaChildrenMobileFooter,
			ctaChildrenDesktop,
			searchInputRef,
			logoAsset,
			logoLink,
			logoLabel,
			navItemCloseIcon,
			navItemOpenIcon,
			navHideMenuText,
			navMenuAriaLabel,
			navMenuCloseIcon,
			navMenuOpenIcon,
			searchLabel = 'Search',
			searchName = 'mobile-nav-search',
			searchHint,
			searchLabelHidden = true,
			searchPlaceholder = 'Search...',
			className = '',
			...otherProps
		},
		ref,
	) {
		const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
		const classes = getClasses({
			classes: [
				'combo-navbar',
				mobileMenuOpen ? 'open' : 'closed',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		let primaryNav: NavListType | undefined;
		// let secondaryNav: NavListType | undefined;
		navLists.forEach((list) => {
			// if (list.type === 'secondary') {
			// 	secondaryNav = list;
			// }
			if (list.type === 'primary' || list.type === undefined) {
				primaryNav = list;
			}
		});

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
			<ErrorBoundary name='Combo Navbar'>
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
								<div
									className={
										styles['primary-wrapper']
									}
								>
									{/* TODO: quicklinks */}
									<NavCallsToAction>
										{ctaChildrenDesktop}
									</NavCallsToAction>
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
									className={
										styles['mobile-nav-menu']
									}
									menuOpen={mobileMenuOpen}
									setMenuOpen={setMobileMenuOpen}
									hideMenuText={navHideMenuText}
									aria-label={navMenuAriaLabel}
									openIcon={navMenuOpenIcon}
									closeIcon={navMenuCloseIcon}
								/>
							</div>
						</div>
						{mobileMenuOpen && (
							<div
								className={styles['mobile-nav-wrapper']}
							>
								<div
									className={
										styles['mobile-nav-body']
									}
								>
									<SearchInput
										className={
											styles['search-input']
										}
										ref={searchInputRef}
										label={searchLabel}
										name={searchName}
										placeholder={searchPlaceholder}
										hint={searchHint}
										labelHidden={searchLabelHidden}
									/>
									<MobileNavigation
										navLists={navLists}
										navOpen={mobileMenuOpen}
										openIcon={navItemOpenIcon}
										closeIcon={navItemCloseIcon}
									/>
								</div>
								<div
									className={
										styles['mobile-nav-footer']
									}
								>
									{SocialsContainer}
									<div
										className={styles['mobile-cta']}
									>
										{ctaChildrenMobileFooter}
									</div>
								</div>
							</div>
						)}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default ComboNavbar;
