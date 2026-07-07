import React, { useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import CascadingNavigation from '../CascadingNavigation';
import NavLogo from '../NavLogo';
import NavMenuButton from '../NavMenuButton';
import MobileNavigation from '../MobileNavigation';
import SocialIconContainer from '../SocialIconContainer';
import SocialIcon from '../SocialIcon';
import NavCallsToAction from '../NavCallsToAction';
import styles from './CascadingNavbar.module.css';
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
const CascadingNavbar = ({ navLists, showSecondaryNav, positionCascadingRightmostDropdownsOnLeft = true, socialMedia, ctaChildrenMobileHeader, ctaChildrenMobileFooter, headerWidgetsDesktop, logoAsset, logoLink, logoLabel, mobileNavItemCloseIcon, mobileNavItemOpenIcon, mobileNavHideMenuText, mobileNavMenuAriaLabel, mobileNavMenuCloseIcon, mobileNavMenuOpenIcon, mobileSearchElement, className = '', ref, ...args }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const classNames = ['navbar', 'cascading-navbar', 'cascading'];
    if (showSecondaryNav) {
        classNames.push('show-secondary');
    }
    else {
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
    let primaryNav;
    let secondaryNav;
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
    const SocialsContainer = (React.createElement(SocialIconContainer, { className: styles.socials }, socialMedia === null || socialMedia === void 0 ? void 0 : socialMedia.map((icon) => (React.createElement("li", { key: icon.social_network, className: styles.social },
        React.createElement(SocialIcon, { socialName: icon.social_network, sizeVariant: 'sm', link: icon.link }))))));
    return (React.createElement(ErrorBoundary, { name: 'Cascading Navbar' },
        React.createElement("div", { ...args, className: classes, ref: ref },
            React.createElement("div", { className: styles.desktop },
                React.createElement("div", { className: styles.logo },
                    React.createElement(NavLogo, { asset: logoAsset, label: logoLabel, link: logoLink })),
                React.createElement("div", { className: styles['desktop-nav-wrapper'] },
                    primaryNav !== undefined && (React.createElement("div", { className: styles['primary-wrapper'] },
                        React.createElement(CascadingNavigation, { "aria-label": 'Primary Navigation', navList: primaryNav, positionRightmostDropdownsOnLeft: positionCascadingRightmostDropdownsOnLeft }),
                        React.createElement(NavCallsToAction, null, headerWidgetsDesktop))),
                    secondaryNav !== undefined &&
                        showSecondaryNav && (React.createElement("div", { className: styles['secondary-wrapper'] },
                        React.createElement(CascadingNavigation, { "aria-label": 'Secondary Navigation', navList: secondaryNav, positionRightmostDropdownsOnLeft: positionCascadingRightmostDropdownsOnLeft }),
                        SocialsContainer)))),
            React.createElement("div", { className: styles['mobile-tablet'] },
                React.createElement("div", { className: styles['mobile-nav-header'] },
                    React.createElement("div", { className: styles['mobile-logo'] },
                        React.createElement(NavLogo, { asset: logoAsset, label: logoLabel, link: logoLink })),
                    React.createElement("div", { className: styles['mobile-cta'] },
                        React.createElement(NavCallsToAction, null, ctaChildrenMobileHeader),
                        React.createElement(NavMenuButton, { className: styles['mobile-nav-menu'], menuOpen: mobileMenuOpen, setMenuOpen: setMobileMenuOpen, hideMenuText: mobileNavHideMenuText, "aria-label": mobileNavMenuAriaLabel, openIcon: mobileNavMenuOpenIcon, closeIcon: mobileNavMenuCloseIcon }))),
                mobileMenuOpen && (React.createElement("div", { className: styles['mobile-nav-wrapper'] },
                    React.createElement("div", { className: styles['mobile-nav-body'] },
                        mobileSearchElement && (React.createElement("div", { className: styles['search-input'] }, mobileSearchElement)),
                        React.createElement(MobileNavigation, { navLists: mobileNav, navOpen: mobileMenuOpen, openIcon: mobileNavItemOpenIcon, closeIcon: mobileNavItemCloseIcon })),
                    React.createElement("div", { className: styles['mobile-nav-footer'] },
                        SocialsContainer,
                        React.createElement("div", { className: styles['mobile-cta'] }, ctaChildrenMobileFooter))))))));
};
export default CascadingNavbar;
