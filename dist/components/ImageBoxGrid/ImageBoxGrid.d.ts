import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { ImageBoxProps } from '../ImageBox/ImageBox';
export type ImageBoxGridImage = Pick<ImageBoxProps, 'image' | 'caption' | 'hidePhotoCredit' | 'hidePhotoCreditIcon'>;
export type ImageBoxGridProps = {
    /**
     * The images to be rendered. There is a maximum of three images that will display.
     */
    images: ImageBoxGridImage[];
    /**
     * An override to hide all photo credits.
     */
    hideAllPhotoCredits?: boolean;
    /**
     * An override to hide all captions.
     */
    hideAllCaptions?: boolean;
} & SVComponentWithRef<'section'>;
/**
 * The ImageBoxGrid component displays up to three ImageBox components in set grid layouts.
 * Accepts MediaType images with generated sources.
 */
declare const ImageBoxGrid: ({ images, hideAllPhotoCredits, hideAllCaptions, className, ref, ...otherProps }: ImageBoxGridProps) => React.JSX.Element;
export default ImageBoxGrid;
