import React, { useState } from 'react';
import debounce from 'lodash-es/debounce';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import NavMenuButton from '../NavMenuButton';
import MobileNavigation from '../MobileNavigation';
import NavCallsToAction from '../NavCallsToAction';
import ComboNavigation from '../ComboNavigation';
import SocialIconContainer from '../SocialIconContainer';
import SocialIcon from '../SocialIcon';
import NavLogo from '../NavLogo';
import styles from './ComboNavbar.module.css';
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
const ComboNavbar = ({ navLists, logoLink, logoLabel, logoAsset, socialMedia, ctaChildrenMobileHeader, ctaChildrenMobileFooter, headerWidgetsDesktop, className = '', shortcutLinks, navMenuAriaLabel, navMenuCloseIcon, navHideMenuText, navMenuOpenIcon, menuCallouts, searchElement, navItemOpenIcon, navItemCloseIcon, ref, ...args }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [shortcutLinksVisible, setShortcutLinksVisible] = useState((shortcutLinks === null || shortcutLinks === void 0 ? void 0 : shortcutLinks.length) || 0);
    const shortcutLinksRef = React.useRef(null);
    const [headerHeight, setHeaderHeight] = useState(0);
    const headerRef = React.useRef(null);
    React.useImperativeHandle(ref, () => headerRef.current);
    const menuBtnRef = React.useRef(null);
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
    let primaryNav;
    navLists.forEach((list) => {
        if (list.type === 'primary' || list.type === undefined) {
            primaryNav = list;
        }
    });
    const MobileSocialsContainer = (React.createElement(SocialIconContainer, { className: styles.socials }, socialMedia === null || socialMedia === void 0 ? void 0 : socialMedia.map((icon) => (React.createElement("li", { key: icon.social_network, className: styles.social },
        React.createElement(SocialIcon, { socialName: icon.social_network, sizeVariant: 'sm', link: icon.link }))))));
    const DesktopSocialsContainer = (React.createElement(React.Fragment, null,
        React.createElement("span", { className: styles['social-title'] }, "Follow\u00A0Us"),
        React.createElement(SocialIconContainer, { className: styles.socials }, socialMedia === null || socialMedia === void 0 ? void 0 : socialMedia.map((icon) => (React.createElement("li", { key: icon.social_network, className: styles.social },
            React.createElement(SocialIcon, { socialName: icon.social_network, sizeVariant: 'md', link: icon.link })))))));
    const checkOverflow = React.useCallback((root) => {
        if (root.scrollWidth > root.clientWidth) {
            setShortcutLinksVisible((prev) => (prev || 1) - 1);
            requestAnimationFrame(() => {
                checkOverflow(root);
            });
        }
    }, []);
    const handleResize = React.useCallback((root) => {
        setShortcutLinksVisible((shortcutLinks === null || shortcutLinks === void 0 ? void 0 : shortcutLinks.length) || 0);
        requestAnimationFrame(() => {
            checkOverflow(root);
        });
    }, [shortcutLinks === null || shortcutLinks === void 0 ? void 0 : shortcutLinks.length, checkOverflow]);
    React.useEffect(() => {
        const { current } = shortcutLinksRef;
        if (!current || !(shortcutLinks === null || shortcutLinks === void 0 ? void 0 : shortcutLinks.length))
            return () => { };
        const debounceResize = debounce(() => handleResize(current), 100);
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
    }, [shortcutLinksRef, handleResize, shortcutLinks === null || shortcutLinks === void 0 ? void 0 : shortcutLinks.length]);
    React.useEffect(() => {
        const { current } = headerRef;
        if (!current)
            return () => { };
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
    const handleEscape = React.useCallback((event) => {
        if (event.key === 'Escape' || event.key === 'ArrowUp') {
            setMenuOpen(false);
            const { current } = menuBtnRef;
            if (current) {
                requestAnimationFrame(() => {
                    current.focus();
                });
            }
        }
    }, [menuBtnRef]);
    React.useEffect(() => {
        if (menuOpen && typeof window !== 'undefined') {
            window.addEventListener('keydown', handleEscape);
            return () => window.removeEventListener('keydown', handleEscape);
        }
        return () => { };
    }, [menuOpen, handleEscape]);
    return (React.createElement(ErrorBoundary, { name: 'Combo Navbar' },
        React.createElement("div", { ...args, className: classes, ref: headerRef, style: {
                '--header-height': `${headerHeight}px`,
            } },
            React.createElement("div", { className: styles.desktop },
                React.createElement("div", { className: styles.logo },
                    React.createElement(NavLogo, { asset: logoAsset, label: logoLabel, link: logoLink })),
                React.createElement("div", { className: styles['desktop-nav-wrapper'] }, primaryNav !== undefined && (React.createElement("div", { className: styles['primary-wrapper'] },
                    React.createElement("nav", { className: styles['shortcut-links'], ref: shortcutLinksRef },
                        React.createElement("ul", null, shortcutLinks === null || shortcutLinks === void 0 ? void 0 : shortcutLinks.map((shortcut, index) => {
                            if (index >=
                                shortcutLinksVisible) {
                                return null;
                            }
                            return (React.createElement("li", { key: `${shortcut.title}${shortcut.link.url}`, className: styles['shortcut-link'] },
                                React.createElement("a", { href: shortcut
                                        .link
                                        .url, rel: 'noreferrer', target: '_blank' }, shortcut.title)));
                        }))),
                    React.createElement(NavCallsToAction, null, headerWidgetsDesktop),
                    React.createElement(NavMenuButton, { ref: menuBtnRef, className: styles['mobile-nav-menu'], onKeyDown: (e) => {
                            if (e.key === 'ArrowDown') {
                                setMenuOpen(true);
                            }
                        }, menuOpen: menuOpen, setMenuOpen: setMenuOpen, hideMenuText: navHideMenuText, "aria-label": navMenuAriaLabel, openIcon: navMenuOpenIcon, closeIcon: navMenuCloseIcon })))),
                menuOpen && (React.createElement("div", { className: styles['combo-menu-wrapper'] },
                    React.createElement("div", { className: styles['desktop-nav-body'] },
                        React.createElement(ComboNavigation, { navLists: navLists, navOpen: menuOpen, openIcon: navItemOpenIcon, closeIcon: navItemCloseIcon })),
                    React.createElement("div", { className: styles['desktop-nav-search'] }, searchElement && (React.createElement("div", { className: styles['search-input'] }, searchElement))),
                    React.createElement("div", { className: styles['desktop-nav-social'] }, DesktopSocialsContainer),
                    !!menuCallouts && (React.createElement("div", { className: styles['desktop-nav-callouts'] }, menuCallouts))))),
            React.createElement("div", { className: styles['mobile-tablet'] },
                React.createElement("div", { className: styles['mobile-nav-header'] },
                    React.createElement("div", { className: styles['mobile-logo'] },
                        React.createElement(NavLogo, { asset: logoAsset, label: logoLabel, link: logoLink })),
                    React.createElement("div", { className: styles['mobile-cta'] },
                        React.createElement(NavCallsToAction, null, ctaChildrenMobileHeader),
                        React.createElement(NavMenuButton, { className: styles['mobile-nav-menu'], menuOpen: menuOpen, setMenuOpen: setMenuOpen, hideMenuText: navHideMenuText, "aria-label": navMenuAriaLabel, openIcon: navMenuOpenIcon, closeIcon: navMenuCloseIcon }))),
                menuOpen && (React.createElement("div", { className: styles['mobile-nav-wrapper'] },
                    React.createElement("div", { className: styles['mobile-nav-search'] }, searchElement && (React.createElement("div", { className: styles['search-input'] }, searchElement))),
                    React.createElement("div", { className: styles['mobile-nav-body-and-footer'] },
                        React.createElement("div", { className: styles['mobile-nav-body'] },
                            React.createElement(MobileNavigation, { navLists: navLists, navOpen: menuOpen, openIcon: navItemOpenIcon, closeIcon: navItemCloseIcon })),
                        React.createElement("div", { className: styles['mobile-nav-footer'] },
                            MobileSocialsContainer,
                            !!menuCallouts && (React.createElement("div", { className: styles['mobile-nav-callouts'] }, menuCallouts)),
                            !!ctaChildrenMobileFooter && (React.createElement("div", { className: styles['mobile-cta'] }, ctaChildrenMobileFooter)))),
                    !!menuCallouts && (React.createElement("div", { className: styles['tablet-nav-callouts'] }, menuCallouts))))))));
};
export default ComboNavbar;
