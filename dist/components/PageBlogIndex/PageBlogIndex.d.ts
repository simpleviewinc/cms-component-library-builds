import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { OverflowNavbarProps } from '../OverflowNavbar';
import { PaginatedSlidesProps } from '../PaginatedSlides';
import { PostcardProps } from '../Postcard';
export type PageBlogIndexProps = {
    /**
     * Settings for the Overflow Navbar component
     */
    navProps?: OverflowNavbarProps;
    /**
     * Settings for the Paginated Slides component
     */
    paginationProps?: Omit<PaginatedSlidesProps, 'children'>;
    /**
     * Blog Posts displayed as Postcards
     */
    posts?: PostcardProps[];
} & SVComponentWithRef;
/**
 * Displays a list of blog posts with optional overflow navigation and pagination
 *
 * CSS Variables:
 * - `--blog-index-container-type-override`: Sets the container type on the posts div
 * - `--blog-index-container-name-override`: Sets the container name on the posts div
 * - `--blog-index-padding-inline-override`: Sets the inline padding of the posts div
 * - `--blog-index-max-width-override`: Sets the max width of the posts div
 */
declare const PageBlogIndex: ({ navProps, paginationProps, posts, className, ref, ...otherProps }: PageBlogIndexProps) => React.JSX.Element;
export default PageBlogIndex;
