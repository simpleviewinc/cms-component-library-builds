import React from 'react';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { CoverProps } from '../Cover';
import { DateTidbitProps } from '../DateTidbit';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
export type DynamicDateMarqueeProps = {
    /**
     * The feature slide data that dsiplays as a Cover.
     */
    featureSlide: CoverProps;
    /**
     * The array of objects representing the non-feature slide data to display as Date Tidbits.
     */
    slides: DateTidbitProps[];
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
 * DynamicDateMarquee displays event data as a cover and up to four tidits.
 */
declare const DynamicDateMarquee: ({ featureSlide, slides, slideHeading, heading, headingTitle, headingLink, headingLinkEndIcon, headingButtonText, fullwidth, className, ref, ...otherProps }: DynamicDateMarqueeProps) => React.JSX.Element;
export default DynamicDateMarquee;
