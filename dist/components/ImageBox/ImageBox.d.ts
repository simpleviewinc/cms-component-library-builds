import React from 'react';
import { ImageType, SVComponentWithRef } from '../../types/shared';
export type ImageBoxProps = {
    /**
     * The image to be rendered (MediaType format)
     */
    image: ImageType;
    /**
     * An optional caption to be displayed below the image
     */
    caption?: string;
    /**
     * Option to show or hide the image credit
     */
    hidePhotoCredit?: boolean;
    /**
     * Option to show or hide the image credit icon
     */
    hidePhotoCreditIcon?: boolean;
    /**
     * Remove the default max width and inline padding
     */
    fullwidth?: boolean;
} & SVComponentWithRef<'figure'>;
/**
 * The Image Box component renders an image with an optional photo credit and caption.
 * Accepts MediaType format with generated sources for responsive image handling.
 */
declare const ImageBox: ({ image: { sources, defaultSource, altText, id, credit }, caption, hidePhotoCredit, hidePhotoCreditIcon, fullwidth, className, ref, ...otherProps }: ImageBoxProps) => React.JSX.Element;
export default ImageBox;
