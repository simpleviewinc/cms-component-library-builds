import React, { forwardRef, useState } from 'react';
import { debounce } from 'lodash';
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
import ComboNavigation from '../../ComboNavigation';
import styles from './ComboNavbar.module.css';

/**
 * The Combo Navbar component displays a header with a combo navigation system
 */
const ComboNavbar = forwardRef<HTMLDivElement, ComboNavbarProps>(
	function ComboNavbar(
		{
			navLists,
			shortcutLinks,
			socialMedia,
			ctaChildrenMobileHeader,
			ctaChildrenMobileFooter,
			menuCallouts,
			headerWidgetsDesktop,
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
				'combo-navbar',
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
