import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import type { SocialIconProps } from '../SocialIcon/SocialIcon';
import { type LinkAsset } from '../Link';
import type { SocialMediaLinkType } from '../../types/data-types';
import { type NavLogoProps } from '../NavLogo';
export type FooterProps = {
    /**
     * A logo to display.
     */
    logo?: NavLogoProps;
    /**
     * Address fields
     */
    address?: {
        line1: string;
        line2?: string;
        line3?: string;
    };
    /**
     * An array of contact info and any link for that information, such as a phone number or email.
     */
    contactInfo?: {
        title: string;
        link?: string;
    }[];
    /**
     * An array os shortcut links.
     */
    links?: {
        link: LinkAsset;
        title?: string;
    }[];
    /**
     * An array of social media link types.
     */
    socialMedia?: SocialMediaLinkType[];
    /**
     * Sets the size of the Social Media icons.
     */
    socialIconSize?: SocialIconProps['sizeVariant'];
    /**
     * An object containing the infor for the `made by` information. `madeByText` will only show if there is not a logo.
     */
    madeBy?: {
        madeByText?: string;
        logo?: NavLogoProps;
        ariaLabel?: string;
    };
    /**
     * The copyright text to show at the bottom of the footer.
     */
    copyrightText?: string;
} & SVComponentWithRef;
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
declare const Footer: ({ logo, address, contactInfo, links, socialMedia, socialIconSize, madeBy, copyrightText, className, ref, ...otherProps }: FooterProps) => React.JSX.Element;
export default Footer;
