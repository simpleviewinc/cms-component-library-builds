import React from 'react';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { ImageTidbitProps } from '../ImageTidbit';
export type YouMayAlsoLikeProps = {
    /**
     * The title for the heading area.
     */
    title?: string;
    /**
     * Determines the heading tag associated with the title.
     */
    heading?: HeadingType;
    /**
     * The array of objects representing the data to display as Image Tidbits.
     */
    slides: {
        heading?: HeadingType;
        hidePhotoCredit?: boolean;
        defaultSize?: {
            width: number;
            aspect: number;
        };
    } & ImageTidbitProps[];
    /**
     * The max number of results to display.
     */
    maxResults?: number | undefined;
    /**
     * Remove the default max width and inline padding
     */
    fullwidth?: boolean;
} & SVComponentWithRef;
/**
 * A component that shows up to the `maxResults` number of related content in the ImageTidbit format.
 *
 * - `--ymal-display-override`: Adjusts the diplay of the whole component.
 * - `--ymal-flex-direction-override`: Adjusts the flex-direction of the whole component.
 * - `--ymal-gap-override`: Adjusts the gap of the whole component.
 *
 *
 * - `--ymal-content-display-override`: Adjusts the diplay of the content / tidbit portion of the component.
 * - `--ymal-content-flex-direction-override`: Adjusts the flex direction of the content / tidbit portion of the component.
 * - `--ymal-content-grid-template-override`: Adjusts the grid template of the content / tidbit portion of the component.
 * - `--ymal-content-gap-override`: Adjusts the diplay of the content / tidbit portion of the component.
 *
 *
 * - `--ymal-title-font-size-override`: Adjusts the font size of the heading title.
 * - `--ymal-title-line-height-override`: Adjusts the line height of the heading title.
 * - `--ymal-title-letter-spacing-override`: Adjusts the letter spacing of the heading title.
 * - `--ymal-title-font-weight-override`: Adjusts the font weight of the heading title.
 */
declare const YouMayAlsoLike: ({ slides, title, heading, maxResults, fullwidth, className, ref, ...otherProps }: YouMayAlsoLikeProps) => React.JSX.Element;
export default YouMayAlsoLike;
