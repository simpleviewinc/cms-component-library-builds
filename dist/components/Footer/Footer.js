import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import SocialIcon from '../SocialIcon';
import SocialIconContainer from '../SocialIconContainer';
import Link, { WrapLink } from '../Link';
import NavLogo from '../NavLogo';
import styles from './Footer.module.css';
/**
 * The footer component displays contact info, relevant links, and other useful information at the foot of the page.
 *
 *
 * The following CSS variables can be utilized to override default styles:
 * - `--footer-background-color-override`: Adjusts the background color of the footer.
 * - `--footer-madeby-copyright-background-color-override`: Adjusts background color of bottom part of the footer that contains the copyright information.
 * - `--footer-color-override`: Adjusts the font color for the text.
 * - `--footer-link-color-override`, `--footer-link-color-active-override`, `--footer-link-color-focus-override`, `--footer-link-color-hover-override`: Adjusts the font color for the shortcut links in all their states.
 * - `--footer-madeby-copyright-flex-direction-override`: Adjusts the content flex direction of the copyright container.
 * - `--footer-content-wrapper-flex-direction-override`: Adjusts the flex direction of the content.
 * - `--footer-content-wrapper-justify-content-override`: Adjusts the content justification of the content.
 * - `--footer-content-wrapper-padding-override`: Adjusts the padding of the of the footer content.
 * - `--footer-madeby-copyright-padding-override`: Adjusts the padding of the of the footer copyright content.
 * - `--footer-contact-font-size-override`, `--footer-contact-lineheight-override`, `--footer-contact-letterspacing-override`, `--footer-contact-font-weight-override`: Adjusts the font weight, size, line-height, and letter-spacing of the address and contact info.
 * - `--footer-contact-font-weight-override`: Adjusts the font weight of the address and contact info.
 * - `--social-icon-gap-override`: Adjusts the gap between each of the social icons.
 */
const Footer = ({ logo, address, contactInfo, links, socialMedia, socialIconSize, madeBy, copyrightText, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['footer', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const madeByAsset = madeBy === null || madeBy === void 0 ? void 0 : madeBy.logo;
    const madeByLogo = madeByAsset === null || madeByAsset === void 0 ? void 0 : madeByAsset.asset;
    const madeByLink = madeByAsset === null || madeByAsset === void 0 ? void 0 : madeByAsset.link;
    return (React.createElement(ErrorBoundary, { name: 'Footer' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement("div", { className: styles['content-wrapper'] },
                React.createElement("div", { className: styles['company-info'] },
                    logo && logo.asset && (React.createElement(NavLogo, { className: styles.logo, asset: logo.asset })),
                    React.createElement("div", { className: styles['contact-info'] },
                        address && (React.createElement(WrapLink, { link: {
                                url: `//maps.google.com/maps/?daddr=${address.line1 || ''} ${address.line2 || ''} ${address.line3 || ''}`,
                                target: '_blank',
                            } },
                            React.createElement("address", null,
                                React.createElement("p", null, address.line1),
                                React.createElement("p", null, address.line2),
                                React.createElement("p", null, address.line3)))),
                        contactInfo && (contactInfo === null || contactInfo === void 0 ? void 0 : contactInfo.length) > 0 && (React.createElement("address", null, contactInfo.map((info) => (React.createElement(WrapLink, { key: info.title, link: info.link
                                ? { url: info.link }
                                : undefined }, info.title))))))),
                React.createElement("div", { className: styles.content },
                    links && links.length > 0 && (React.createElement("div", { className: styles.links }, links.map((link) => (React.createElement(Link, { key: link.title, to: link.link }, link.title))))),
                    socialMedia && (socialMedia === null || socialMedia === void 0 ? void 0 : socialMedia.length) > 0 && (React.createElement(SocialIconContainer, { className: styles.socials }, socialMedia === null || socialMedia === void 0 ? void 0 : socialMedia.map((icon) => (React.createElement("li", { key: icon.social_network, className: styles.social },
                        React.createElement(SocialIcon, { socialName: icon.social_network, sizeVariant: socialIconSize || 'md', link: icon.link })))))))),
            React.createElement("div", { className: styles['madeby-copyright'] },
                React.createElement(WrapLink, { className: styles.madeby, "aria-label": (madeBy === null || madeBy === void 0 ? void 0 : madeBy.ariaLabel) || 'Made by Simpleview', link: madeByLink
                        ? {
                            url: madeByLink.url,
                            target: madeByLink.target,
                        }
                        : undefined }, madeBy === null || madeBy === void 0 ? void 0 :
                    madeBy.madeByText,
                    React.isValidElement(madeByLogo) && madeByLogo),
                React.createElement("div", { className: styles.copyright }, copyrightText)))));
};
export default Footer;
