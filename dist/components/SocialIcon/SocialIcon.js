import React from 'react';
import { faFacebookF, faInstagram, faLinkedin, faReddit, faSnapchat, faTiktok, faXTwitter, faYoutube, faPinterest, } from '@fortawesome/free-brands-svg-icons';
import { getClasses } from '../../lib/componentLib';
import { WrapLink } from '../Link';
import Icon from '../Icon';
import ErrorBoundary from '../ErrorBoundary';
import styles from './SocialIcon.module.css';
export const socialTypes = {
    facebook: faFacebookF,
    instagram: faInstagram,
    snapchat: faSnapchat,
    tiktok: faTiktok,
    'twitter-x': faXTwitter,
    youtube: faYoutube,
    linkedin: faLinkedin,
    reddit: faReddit,
    pinterest: faPinterest,
};
/**
 * The Social Icons component displays any number of social media links with icons, plus an optional title.
 *
 * The following CSS variables can be used to override default styles:
 * - `--social-icon-color-override` sets the icon color
 * - `--social-icon-background-override` sets the icon background color if `variant` is set to `link`
 * - `--social-icon-border-radius-override` sets the border radius.
 * - `--social-icon-aspect-ratio-override` sets the aspect-ratio.
 * - `--social-icon-width-override` sets the width of the entire clickable area.
 */
const SocialIcon = (props) => {
    const { socialName, sizeVariant = 'sm', link, customIcon, className = '', ...otherProps } = props;
    const classes = getClasses({
        classes: [
            'social-icon',
            sizeVariant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    let ariaLabel = socialName;
    let dispayedIcon;
    if (socialName === 'custom' && customIcon) {
        dispayedIcon = customIcon;
        // handle edge cases where only name is passed.
        if (customIcon.widthType === undefined) {
            dispayedIcon.widthType = 'fixed';
        }
        if (customIcon.iconSize === undefined) {
            dispayedIcon.iconSize =
                sizeVariant === 'lg' ? 'xl' : sizeVariant;
        }
        if (link && link.url) {
            const domainName = link &&
                (link === null || link === void 0 ? void 0 : link.url.replace(/^https?:\/\//, '').replace(/^www\./, '').split('.')[0]);
            ariaLabel = domainName;
        }
    }
    else if (socialName !== 'custom') {
        dispayedIcon = {
            def: socialTypes[socialName],
            iconSize: sizeVariant === 'lg' ? 'xl' : sizeVariant,
            widthType: 'fixed',
        };
    }
    else {
        return React.createElement("span", null);
    }
    const iconNode = (React.createElement(Icon, { def: dispayedIcon.def, iconSize: dispayedIcon.iconSize, widthType: dispayedIcon.widthType }));
    if (link) {
        return (React.createElement(ErrorBoundary, { name: 'SocialIcons' },
            React.createElement(WrapLink, { className: classes, link: link, "aria-label": `visit our ${ariaLabel} page`, ...otherProps }, iconNode)));
    }
    return (React.createElement(ErrorBoundary, { name: 'SocialIcons' },
        React.createElement(WrapLink, { className: classes, ...otherProps }, iconNode)));
};
export default SocialIcon;
