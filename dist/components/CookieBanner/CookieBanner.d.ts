import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { LinkAsset } from '../Link';
import { type IconProps } from '../Icon';
export type CookieBannerProps = {
    /**
     * Description on banner
     */
    description?: string;
    /**
     * Link to render on banner
     */
    link?: LinkAsset;
    /**
     * Text for the link on banner
     */
    linkText?: string;
    /**
     * Button text that closes the banner
     */
    buttonText?: string;
    /**
     * Icon override for the button that closes the banner
     */
    closeIcon?: IconProps;
} & SVComponentWithChildrenAndRef<'dialog'>;
/**
 * A Banner displaying specific info regarding cookies and accepting their use.
 *
 * The following classes and CSS variables can be utilized for conditional rendering / to override default styles:
 * - `--cookie-banner-width-override`: Overrides the width of the banner.
 * - `--cookie-banner-max-width-override`: Overrides the max-width of the banner.
 * - `--cookie-banner-margin-override`: Overrides the margin of the banner.
 * - `--cookie-banner-bottom-override`: Overrides the fixed bottom position of the banner.
 * - `--cookie-banner-left-override`: Overrides the fixed left position of the banner.
 * - `--cookie-banner-box-shadow-override`: Adjusts box-shadow of the banner.
 * - `--cookie-banner-border-override`: Adjusts the border of the banner.
 * - `--cookie-banner-border-radius-override`: Adjusts the border radius of the banner.
 * - `--cookie-banner-padding-override`: Adjusts the padding of the banner.
 * - `--cookie-banner-inner-flex-direction-override`: Adjusts flex-direction of the banner content.
 * - `--cookie-banner-inner-gap-override`: Adjusts gap of the banner content.
 * - `--cookie-banner-link-display-override`: Adjusts the position of the link in the banner content.
 */
declare const CookieBanner: ({ description, link, linkText, buttonText, closeIcon, children, className, ref, ...otherProps }: CookieBannerProps) => React.JSX.Element | null;
export default CookieBanner;
