import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { SearchFilterBarProps } from '../SearchFilterBar';
import { SearchResultSlideProps } from '../SearchResultSlide';
import { PaginatedSlidesProps } from '../PaginatedSlides';
export type PageSearchDetailProps = {
    /**
     * Sets the title of the page
     */
    title?: string;
    /**
     * Settings for the Search Filter Bar
     */
    filterBarProps?: SearchFilterBarProps;
    /**
     * Settings for the Paginated Slides component
     */
    paginationProps?: Omit<PaginatedSlidesProps, 'children'>;
    /**
     * Search Results
     */
    slides?: Omit<SearchResultSlideProps, 'fullwidth'>[];
} & SVComponentWithRef;
/**
 * Displays a list of search results with optional filter bar and pagination
 *
 * CSS Variables:
 * - `--search-detail-container-type-override`: Sets the container type of the slides div
 * - `--search-detail-container-name-override`: Sets the container name of the slides div
 * - `--search-detail-padding-inline-override`: Sets the inline padding of the slides div
 * - `--search-detail-max-width-override`: Sets the max width of the slides div
 */
declare const PageSearchDetail: ({ title, filterBarProps, paginationProps, slides, className, ref, ...otherProps }: PageSearchDetailProps) => React.JSX.Element;
export default PageSearchDetail;
