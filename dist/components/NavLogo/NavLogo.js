import React from 'react';
import Link from '../Link';
import Image from '../Image';
import styles from './NavLogo.module.css';
const LogoLink = ({ link, label, children, }) => {
    return (React.createElement(Link, { className: styles['nav-logo'], "aria-label": label, to: link }, children));
};
const NavLogo = ({ link = { url: '/', target: '_self' }, label = 'Go to homepage', asset, }) => {
    if (React.isValidElement(asset)) {
        return (React.createElement(LogoLink, { link: link, label: label }, asset));
    }
    const img = asset;
    return (React.createElement(LogoLink, { link: link, label: label },
        React.createElement(Image, { id: img === null || img === void 0 ? void 0 : img.id, alt: img === null || img === void 0 ? void 0 : img.altText, "aria-hidden": 'true', sources: img === null || img === void 0 ? void 0 : img.sources, defaultSource: img === null || img === void 0 ? void 0 : img.defaultSource, altText: img === null || img === void 0 ? void 0 : img.altText, loading: img === null || img === void 0 ? void 0 : img.loading, dimensions: 'unset' })));
};
export default NavLogo;
