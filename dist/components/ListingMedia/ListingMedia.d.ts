import React from 'react';
import { SVComponentWithRef, ImageType } from '../../types/shared';
import { LinkAsset } from '../Link';
export type ListingMediaProps = {
    assets: ImageType[];
    /**
     * Determines whether to render the Favorites button.
     */
    hasTripBuilder?: boolean;
    /**
     * The type and id of the favorited LEO listing.
     */
    favoritesData?: {
        type: string;
        id: string | number;
    };
    /**
     * Adds a link to wrap the image.
     */
    link?: LinkAsset;
    /**
     * Sets the padding around the favorites button (px).
     */
    favBtnPadding?: number;
} & SVComponentWithRef;
/**
 * The `ListingMedia` component renders an image with a controlled aspect ratio, as well as a favorites button, if needed. This is primarily used LEO listings.
 */
declare const ListingMedia: ({ assets, hasTripBuilder, link, favBtnPadding, favoritesData, className, ref, ...otherProps }: ListingMediaProps) => React.JSX.Element;
export default ListingMedia;
