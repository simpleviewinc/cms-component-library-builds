import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type RatingProps = {
    /**
     * Sets the rating level in 1/2 increments on a scale of 5.
     */
    rating: number;
    /**
     * Sets the rating type.
     */
    ratingType?: 'tripAdvisor' | 'viator' | 'custom';
    /**
     * Sets the color variant. Not used if `ratingType` is set to `'tripAdvisor'`
     */
    colorVariant?: 'black' | 'white';
    /**
     * Sets the rating image for Tripadvisor ratings. Required if `ratingType` is set to `'tripAdvisor'`
     */
    tripAdvisorRatingImageUrl?: string;
    /**
     * Sets the icon shape for the `custom` rating type.
     */
    customIconShape?: 'circle' | 'star';
    /**
     * Displays an image before the ratings for the `custom` rating type.
     */
    customLeadingImage?: React.ReactNode;
    /**
     * Displays the ratings count for the `custom` rating type and the `Viator` variant.
     */
    totalRatings?: number;
    /**
     * The link of the rating service to provide to the `Wraplink`.
     */
    ratingLink?: string;
} & SVComponentWithRef;
/**
 * The Rating component returns a simple `<div>` tag with five icons in a row. The specified rating determines how many icons are filled.
 */
declare const Rating: ({ rating, ratingType, colorVariant, tripAdvisorRatingImageUrl, totalRatings, ratingLink, customIconShape, customLeadingImage, className, ref, ...props }: RatingProps) => React.JSX.Element | null;
export default Rating;
