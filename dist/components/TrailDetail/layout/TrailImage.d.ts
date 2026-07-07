import React from 'react';
import type { ImageType, SVComponentWithRef } from '../../../types/shared';
import { LightboxMediaImage, LightboxMediaSlider } from '../../LightboxMedia/LightboxMedia';
import { GenerateSourcesProps } from '../../../hooks';
import { ExpandButtonProps } from '../../ExpandButton';
export type TrailImageProps = {
    asset?: ImageType;
    /**
     * Array of images or videos that will display in a Lightbox.
     */
    sliderMedia?: LightboxMediaSlider | LightboxMediaImage;
    /**
     * Sets the format of the primary asset.
     */
    assetFormat?: {
        loading?: 'lazy' | 'eager';
        dimensions?: 'auto' | 'unset';
    } & Omit<GenerateSourcesProps, 'asset'>;
    /**
     * Text overrride for the image's expand button.
     */
    imageExpandButtonText?: string;
    /**
     * Icon overrride for the image's expand button.
     */
    imageExpandButtonIcon?: ExpandButtonProps['icon'];
} & SVComponentWithRef;
declare const TrailImage: ({ sliderMedia, asset, imageExpandButtonText, imageExpandButtonIcon, className, ref, ...otherProps }: TrailImageProps) => React.JSX.Element;
export default TrailImage;
