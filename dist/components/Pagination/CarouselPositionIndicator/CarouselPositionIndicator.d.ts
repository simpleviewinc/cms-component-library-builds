import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
export type CarouselPositionIndicatorProps = {
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
    /**
     * Current page
     */
    page?: number;
    /**
     * Total number of pages
     */
    totalPages?: number;
} & SVComponentWithRef;
/**
 * The CarouselPositionIndicator component is a simple indicator component that displays the current page and the total number of pages in a carousel.
 *
 * CSS Variables:
 *
 * - `--carousel-position-indicator-transition-params`: The transition parameters for the indicator (e.g. `200ms ease 0s`)
 * - `--carousel-position-indicator-background-color-base`: The base color for the indicator
 * - `--carousel-position-indicator-background-transparency`: The transparency for the indicator (opposite to opacity)
 * - `--carousel-position-indicator-background-color`: The final color for the indicator (ignores transparency)
 * - `--carousel-position-indicator-width`: The width of the indicator (defaults to `100%`)
 * - `--carousel-position-indicator-height`: The height of the indicator
 * - `--carousel-position-indicator-border-radius`: The border radius of the indicator
 * - `--carousel-position-indicator-thumb-color`: The color of the indicator thumb
 */
declare const CarouselPositionIndicator: ({ page: pageArg, totalPages, className, ref, ...otherProps }: CarouselPositionIndicatorProps) => React.JSX.Element | null;
export default CarouselPositionIndicator;
