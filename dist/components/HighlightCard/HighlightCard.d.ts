import React from 'react';
import { HeadingType, SVComponentWithRef } from '../../types/shared';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import { HighlightCardSlideProps } from './HighlightCardSlide/HighlightCardSlide';
export type HighlightCardProps = {
    /**
     * The data array to render
     */
    dataArray?: (HighlightCardSlideProps & {
        slideId?: string;
    })[];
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
     * The heading tag level for the slide title
     */
    slideHeading?: HeadingType;
    /**
     * Remove the default max width and inline padding
     */
    fullwidth?: boolean;
    /**
     * The text of the read more button if not provided at the slide level
     */
    defaultButtonText?: string;
} & SVComponentWithRef;
/**
 * The HighlightCard component displays between 2 and 4 highlight cards in a row.
 *
 * If the `dataArray` prop is empty or contains less than 2 slides, the component will not render anything.
 *
 * If the `dataArray` prop contains more than 4 slides, the component will only display the first 4 slides.
 */
declare const HighlightCard: ({ dataArray: dataArrayArg, headingTitle, heading, slideHeading, headingLink, headingLinkEndIcon, headingButtonText, className, fullwidth, defaultButtonText, ref, ...otherProps }: HighlightCardProps) => React.JSX.Element | null;
export default HighlightCard;
