import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { PaginationProps } from '../Pagination/Pagination';
export type PaginatedSlidesProps = {
    /**
     * Callback function that runs when a page change is requested
     */
    onPageChange?: (targetPage: number) => void;
    /**
     * Sets the `aria-label` attribute on the `Pagination` component (See `Pagination` component for default value)
     */
    paginationAriaLabel?: string;
    /**
     * Override the default behavior of hiding `Pagination` if there is only one page
     */
    alwaysShowPagination?: boolean;
    /**
     * Sets the `aria-label` attribute on the `PaginatedSlides` component
     */
    'aria-label'?: string;
} & SVComponentWithChildrenAndRef<'section'> & Omit<PaginationProps, 'aria-label' | 'handleClick'>;
/**
 * The `PaginatedSlides` component renders children and pagination controls.
 *
 * CSS Variables:
 * - `--paginated-slides-pagination-gap`: gap between the slides and pagination
 * - `--paginated-slides-slides-gap`: gap between the slides
 * - `--paginated-slides-max-width`: max width of the container
 * - `--paginated-slides-max-slide-width`: max width of the slides
 * - `--paginated-slides-max-pagination-width`: max width of the pagination controls
 */
declare const PaginatedSlides: ({ className, children, currentPage, totalPages, onPageChange, paginationAriaLabel, alwaysShowPagination, ref, ...otherProps }: PaginatedSlidesProps) => React.JSX.Element;
export default PaginatedSlides;
