import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
export type PaginationProps = {
    /**
     * The current page to highlight
     */
    currentPage?: number;
    /**
     * Total number of pages that will appear in the pagination component
     */
    totalPages?: number;
    /**
     * Function to be called when the previous/next buttons are clicked.
     */
    handleClick?: (target: number) => void;
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
} & SVComponentWithRef;
/**
 * The pagination component is used to add previous, next, and page number buttons to be able to navigate data such as LEO listings.
 * This component does not house logic and is just a navigaton piece with a function that will return either a relating number depending on the button clicked.
 * CSS Classes for theming:
 * - `.variant-small`: Target the small variant
 * - `.variant-large`: Target the large variant
 * - `.numbers`: This is the div that holds all the pages buttons
 * - `.page-buttons`: Each page number buttons has this class
 * - `.current-page`: The active page button
 * - `.elipsis`: Target the elipsis spans
 */
declare const Pagination: ({ className, currentPage: currentPageArg, totalPages: totalPagesArg, handleClick, ref, ...args }: PaginationProps) => React.JSX.Element;
export default Pagination;
