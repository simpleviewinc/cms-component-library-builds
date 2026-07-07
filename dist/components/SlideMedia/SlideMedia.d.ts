import React from 'react';
import { SVComponentWithRef, MediaType } from '../../types/shared';
import { FavoriteButtonProps } from '../FavoriteButton';
import { LinkAsset } from '../Link';
export type SlideMediaProps = {
    /**
     * Sets the slide image
     */
    asset: MediaType;
    /**
     * Tuple to set the aspect ratio, `[width, height]`
     */
    aspectRatio?: [number, number];
    /**
     * Determines whether to render the Tripbuilder button
     */
    hasTripBuilder?: boolean;
    /**
     * Adds a link to wrap the image
     */
    link?: LinkAsset;
    /**
     * A label associated with the link for accessibility purposes
     */
    'aria-label'?: string;
    /**
     * Sets the size of the play button for videos
     */
    playButtonSize?: 'medium' | 'large';
    /**
     * Sets the padding around the favorites button.
     */
    favBtnPadding?: number;
    /**
     * The type and id of the favorited slide.
     */
    favoritesData?: FavoriteButtonProps['favoritesData'];
} & SVComponentWithRef;
/**
 * The `SlideMedia` component renders an image with a controlled aspect ratio, as well as a video play button and tripbuilder button, if needed. This is primarily used for variants of the `Card` component.
 */
declare const SlideMedia: ({ asset, aspectRatio, hasTripBuilder, link, playButtonSize, favBtnPadding, favoritesData, className, ref, ...otherProps }: SlideMediaProps) => React.JSX.Element;
export default SlideMedia;
