import React from 'react';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { CoverProps } from '../Cover';
import { PostcardProps } from '../Postcard';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
export type DynamicMarqueeProps = {
    /**
     * The feature slide data that dsiplays as a Cover.
     */
    featureSlide: CoverProps;
    /**
     * The array of objects representing the non-feature slide data to display as Postcards.
     */
    slides: PostcardProps[];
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
     * Remove the default max width and inline padding
     */
    fullwidth?: boolean;
} & SVComponentWithRef;
/**
 * Dynamic Marquee displays data as a cover and three postcards.
 */
declare const DynamicMarquee: ({ featureSlide, slides, slideHeading, heading, headingTitle, headingLink, headingLinkEndIcon, headingButtonText, fullwidth, className, ref, ...otherProps }: DynamicMarqueeProps) => React.JSX.Element;
export default DynamicMarquee;
