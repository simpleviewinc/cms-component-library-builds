import React from 'react';
import { ImageType, SVComponentWithRef, SVSharedCollectionTypeBase } from '../../types/shared';
export type MapPinSlideProps = Pick<SVSharedCollectionTypeBase, 'title' | 'heading' | 'websiteUrl' | 'rating'> & {
    asset?: ImageType;
    /**
     * The text to display below the title in a slightly smaller type.
     */
    subtitle?: string;
    /**
     * The average rate to display. Should include the currency symbol.
     */
    averageRate?: string;
} & SVComponentWithRef;
/**
 * MapPinSlide displays data as an image next to text. It is intended for use with the `Map` component.
 */
declare const MapPinSlide: ({ title, heading, subtitle, averageRate, websiteUrl, rating, asset, className, ref, ...otherProps }: MapPinSlideProps) => React.JSX.Element;
export default MapPinSlide;
