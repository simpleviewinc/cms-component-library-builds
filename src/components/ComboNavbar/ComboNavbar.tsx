import React, { forwardRef, useState } from 'react';
import { debounce } from 'lodash';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import { type LinkAsset } from '../Link';
import { type NavListType } from '../../types/navigation/NavigationType';
import { type SocialMediaLinkType } from '../../types/data-types';
import NavMenuButton, {
	type NavMenuButtonProps,
} from '../NavMenuButton';
import MobileNavigation, {
	type MobileNavigationProps,
} from '../MobileNavigation';
import SearchInput, { type SearchInputProps } from '../SearchInput';
import { type SVComponent } from '../../types/shared';
import { type NavigationSearchProps } from '../NavigationSearch';
import NavCallsToAction from '../NavCallsToAction';
import ComboNavigation from '../ComboNavigation';
import SocialIconContainer from '../SocialIconContainer';
import SocialIcon from '../SocialIcon';
import { type SocialTypes } from '../SocialIcon/SocialIcon';
import styles from './ComboNavbar.module.css';
import NavLogo, { type NavLogoProps } from '../NavLogo';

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
} & SVComponent &
	NavigationSearchProps;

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

const ComboNavbar = forwardRef<HTMLDivElement, ComboNavbarProps>(
	function ComboNavbar(
		{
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
			navItemOpenIcon,
			navItemCloseIcon,
			...args
		},
		ref,
	) {
		const [menuOpen, setMenuOpen] = useState(false);
		const [shortcutLinksVisible, setShortcutLinksVisible] =
			useState(shortcutLinks?.length || 0);
		const shortcutLinksRef = React.useRef<HTMLDivElement>(null);
		const [headerHeight, setHeaderHeight] = useState(0);
		const headerRef = React.useRef<HTMLDivElement>(null);
		React.useImperativeHandle(
			ref,
			() => headerRef.current as HTMLDivElement,
		);
		const menuBtnRef = React.useRef<HTMLButtonElement>(null);

		const classes = getClasses({
			classes: [
				'navbar',
				'combo-navbar',
				'combo',
				menuOpen ? 'open' : 'closed',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		let primaryNav: NavListType | undefined;
		navLists.forEach((list) => {
			if (list.type === 'primary' || list.type === undefined) {
				primaryNav = list;
			}
		});

		const MobileSocialsContainer = (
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

		const DesktopSocialsContainer = (
			<>
				<span className={styles['social-title']}>
					Follow&nbsp;Us
				</span>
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
								sizeVariant='md'
								link={icon.link}
							/>
						</li>
					))}
				</SocialIconContainer>
			</>
		);

		const checkOverflow = React.useCallback((root: HTMLElement) => {
			if (root.scrollWidth > root.clientWidth) {
				setShortcutLinksVisible((prev) => (prev || 1) - 1);
				requestAnimationFrame(() => {
					checkOverflow(root);
				});
			}
		}, []);

		const handleResize = React.useCallback(
			(root: HTMLElement) => {
				setShortcutLinksVisible(shortcutLinks?.length || 0);
				requestAnimationFrame(() => {
					checkOverflow(root);
				});
			},
			[shortcutLinks?.length, checkOverflow],
		);

		React.useEffect(() => {
			const { current } = shortcutLinksRef;
			if (!current || !shortcutLinks?.length) return () => {};

			const debounceResize = debounce(
				() => handleResize(current),
				100,
			);

			setTimeout(() => {
				debounceResize();
			}, 1);

			['resize', 'orientationchange'].forEach((event) => {
				window.addEventListener(event, debounceResize);
			});

			return () => {
				['resize', 'orientationchange'].forEach((event) => {
					window.removeEventListener(event, debounceResize);
				});
			};
		}, [shortcutLinksRef, handleResize, shortcutLinks?.length]);

		React.useEffect(() => {
			const { current } = headerRef;
			if (!current) return () => {};
			setHeaderHeight(current.clientHeight);

			['resize', 'orientationchange'].forEach((event) => {
				window.addEventListener(event, () => {
					setHeaderHeight(current.clientHeight);
				});
			});

			return () => {
				['resize', 'orientationchange'].forEach((event) => {
					window.removeEventListener(event, () => {
						setHeaderHeight(current.clientHeight);
					});
				});
			};
		}, [headerRef]);

		const handleEscape = React.useCallback(
			(event: KeyboardEvent) => {
				if (event.key === 'Escape' || event.key === 'ArrowUp') {
					setMenuOpen(false);
					const { current } = menuBtnRef;
					if (current) {
						requestAnimationFrame(() => {
							current.focus();
						});
					}
				}
			},
			[menuBtnRef],
		);

		React.useEffect(() => {
			if (menuOpen && typeof window !== 'undefined') {
				window.addEventListener('keydown', handleEscape);
				return () =>
					window.removeEventListener('keydown', handleEscape);
			}
			return () => {};
		}, [menuOpen, handleEscape]);

		return (
			<ErrorBoundary name='Combo Navbar'>
				<div
					{...args}
					className={classes}
					ref={headerRef}
					style={
						{
							'--header-height': `${headerHeight}px`,
						} as React.CSSProperties
					}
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
									<nav
										className={
											styles['shortcut-links']
										}
										ref={shortcutLinksRef}
									>
										<ul>
											{shortcutLinks?.map(
												(shortcut, index) => {
													if (
														index >=
														shortcutLinksVisible
													) {
														return null;
													}

													return (
														<li
															key={`${shortcut.title}${shortcut.link.url}`}
															className={
																styles[
																	'shortcut-link'
																]
															}
														>
															<a
																href={
																	shortcut
																		.link
																		.url
																}
																rel='noreferrer'
																target='_blank'
															>
																{
																	shortcut.title
																}
															</a>
														</li>
													);
												},
											)}
										</ul>
									</nav>
									<NavCallsToAction>
										{headerWidgetsDesktop}
									</NavCallsToAction>
									<NavMenuButton
										ref={menuBtnRef}
										className={
											styles['mobile-nav-menu']
										}
										onKeyDown={(e) => {
											if (e.key === 'ArrowDown') {
												setMenuOpen(true);
											}
										}}
										menuOpen={menuOpen}
										setMenuOpen={setMenuOpen}
										hideMenuText={navHideMenuText}
										aria-label={navMenuAriaLabel}
										openIcon={navMenuOpenIcon}
										closeIcon={navMenuCloseIcon}
									/>
								</div>
							)}
						</div>
						{menuOpen && (
							<div
								className={styles['combo-menu-wrapper']}
							>
								<div
									className={
										styles['desktop-nav-body']
									}
								>
									<ComboNavigation
										navLists={navLists}
										navOpen={menuOpen}
										openIcon={navItemOpenIcon}
										closeIcon={navItemCloseIcon}
									/>
								</div>
								<div
									className={
										styles['desktop-nav-search']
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
								</div>
								<div
									className={
										styles['desktop-nav-social']
									}
								>
									{DesktopSocialsContainer}
								</div>
								{!!menuCallouts && (
									<div
										className={
											styles[
												'desktop-nav-callouts'
											]
										}
									>
										{menuCallouts}
									</div>
								)}
							</div>
						)}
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
									menuOpen={menuOpen}
									setMenuOpen={setMenuOpen}
									hideMenuText={navHideMenuText}
									aria-label={navMenuAriaLabel}
									openIcon={navMenuOpenIcon}
									closeIcon={navMenuCloseIcon}
								/>
							</div>
						</div>
						{menuOpen && (
							<div
								className={styles['mobile-nav-wrapper']}
							>
								<div
									className={
										styles['mobile-nav-search']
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
								</div>
								<div
									className={
										styles[
											'mobile-nav-body-and-footer'
										]
									}
								>
									<div
										className={
											styles['mobile-nav-body']
										}
									>
										<MobileNavigation
											navLists={navLists}
											navOpen={menuOpen}
											openIcon={navItemOpenIcon}
											closeIcon={navItemCloseIcon}
										/>
									</div>
									<div
										className={
											styles['mobile-nav-footer']
										}
									>
										{MobileSocialsContainer}
										{!!menuCallouts && (
											<div
												className={
													styles[
														'mobile-nav-callouts'
													]
												}
											>
												{menuCallouts}
											</div>
										)}
										{!!ctaChildrenMobileFooter && (
											<div
												className={
													styles['mobile-cta']
												}
											>
												{
													ctaChildrenMobileFooter
												}
											</div>
										)}
									</div>
								</div>
								{!!menuCallouts && (
									<div
										className={
											styles[
												'tablet-nav-callouts'
											]
										}
									>
										{menuCallouts}
									</div>
								)}
							</div>
						)}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default ComboNavbar;
