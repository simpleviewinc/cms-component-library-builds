import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { ButtonProps } from '../Button';
import { ImageProps } from '../Image';
export type MapPlaceholderProps = {
    /**
     * The text to display in the button
     */
    buttonText?: string;
    /**
     * The placeholder image to display
     */
    placeholderImage?: ImageProps;
    /**
     * Tuple to set the image aspect ratio, `[width, height]`
     */
    aspectRatio?: [number, number];
} & SVComponentWithChildrenAndRef<'button'> & ButtonProps;
/**
 * The MapPlaceholder component creates a placeholder for a map.
 *
 * The `children` passed in will be displayed only when the button
 * is clicked.
 *
 * A static image is used as a placeholder until the map is loaded.
 */
declare const MapPlaceholder: ({ buttonText, variant, size, startIcon, placeholderImage, aspectRatio, children, className, ref, ...args }: MapPlaceholderProps) => React.JSX.Element;
export default MapPlaceholder;
