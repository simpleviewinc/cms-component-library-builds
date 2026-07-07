import React from 'react';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { CoverProps } from '../Cover';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
export type DynamicMosaicProps = {
    /**
     * The array of objects representing the slides to display.
     */
    slides: CoverProps[];
    /**
     * Determines the heading tag for the slides.
     */
    slideHeading?: HeadingType;
    /**
     * The title for the heading area
     */
    headingTitle?: string;
    /**
     * The view all button name for the heding area
     */
    headingButtonText?: string;
    /**
     * The link props for the view all button
     */
    headingLink?: LinkProps;
    /**
     * The end icon for the view all button
     */
    headingLinkEndIcon?: IconProps;
    /**
     * The heading tag level for the heading title
     */
    heading?: HeadingType;
    /**
     * Hides the description from media gallery and default variants.
     */
    hideDescription?: boolean;
    /**
     * Remove the default max width and inline padding
     */
    fullwidth?: boolean;
} & SVComponentWithRef;
/**
 * Dynamic Mosaic displays data as a covers in set layouts of 3 or 4 slides.
 */
declare const DynamicMosaic: ({ slides, slideHeading, heading, headingTitle, headingLink, headingLinkEndIcon, headingButtonText, hideDescription, fullwidth, className, ref, ...otherProps }: DynamicMosaicProps) => React.JSX.Element;
export default DynamicMosaic;
