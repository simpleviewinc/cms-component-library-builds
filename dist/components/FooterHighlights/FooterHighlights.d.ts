import React from 'react';
import { HeadingType, SVComponentWithRef, ImageType } from '../../types/shared';
import { LinkAsset } from '../Link';
export type FooterHighlightSlide = {
    /**
     * Optional heading level
     */
    heading?: HeadingType;
    /**
     * Title for the footer highlight
     */
    title: string;
    /**
     * Description text for the footer highlight
     */
    description?: string;
    /**
     * URL for the footer highlight
     */
    link?: LinkAsset;
    /**
     * Background image for the footer highlight
     */
    image: ImageType;
    /**
     * Icon for the footer highlight
     */
    icon?: React.ReactNode;
};
export type FooterHighlightsProps = {
    /**
     * Content to be displayed, supports a maximum of 3 slides
     */
    slides: FooterHighlightSlide[];
} & SVComponentWithRef;
/**
 * Footer Highlights displays up to 3 slides above the footer.
 *
 * CSS Variables:
 * - `--footer-highlights-slide-media-bg`: The background gradient over the image
 * - `--footer-highlights-padding-inline`: Inline padding of the slide content
 * - `--footer-highlights-padding-block`: Block padding of the slide content
 * - `--footer-highlights-icon-gap`: Gap between the icon and text content
 * - `--footer-highlights-slide-gap`: Gap between slides
 * - `--footer-highlights-description-max-width`: Maximum width of the description text
 */
declare const FooterHighlights: ({ slides, className, ref, ...otherProps }: FooterHighlightsProps) => React.JSX.Element | null;
export default FooterHighlights;
