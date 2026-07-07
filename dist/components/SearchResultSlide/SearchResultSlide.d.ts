import React from 'react';
import { DangerousHtml, HeadingType, SVComponentWithRef, ImageType } from '../../types/shared';
import { LinkAsset } from '../Link';
export type SearchResultSlideProps = {
    /**
     * Image to be displayed
     */
    image?: ImageType;
    /**
     * Page title
     */
    title: DangerousHtml;
    /**
     * Page description
     */
    description?: DangerousHtml;
    /**
     * Page type (Listings/Events/Blog/etc.)
     */
    pageType?: string;
    /**
     * Link to page. If "display" is not provided,
     * the path of the url will be displayed.
     */
    link: LinkAsset & {
        display?: DangerousHtml;
    };
    /**
     * Heading tag level for title
     */
    heading?: HeadingType;
    /**
     * Allows the conent of the slide to be selected by the user
     */
    allowUserSelectText?: boolean;
    /**
     * Toggle default gutters
     */
    fullwidth?: boolean;
} & Omit<SVComponentWithRef, 'title'>;
/**
 * Search Result Slide displays a clickable search result
 *
 * CSS Variables:
 * - `--search-result-slide-padding-inline`: Override inline padding (disabled when `fullwidth` is `true`)
 * - `--search-result-slide-max-width`: Override max width (disabled when `fullwidth` is `true`)
 * - `--search-result-slide-img-border-radius`: Override the image border radius
 */
declare const SearchResultSlide: ({ image, heading, title, description, pageType, link, allowUserSelectText, fullwidth, className, ref, ...otherProps }: SearchResultSlideProps) => React.JSX.Element | null;
export default SearchResultSlide;
