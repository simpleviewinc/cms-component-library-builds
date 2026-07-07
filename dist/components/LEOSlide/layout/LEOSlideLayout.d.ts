import React from 'react';
import { ImageType, SVSharedCollectionTypeBase, SVComponentWithChildrenAndRef } from '../../../types/shared';
export type LEOSlideLayoutProps = Pick<SVSharedCollectionTypeBase, 'title' | 'id' | 'hasTripBuilder' | 'link' | 'heading' | 'favoritesKey'> & {
    /**
     * Array of transformed image assets in ImageType format
     */
    assets: ImageType[];
    /**
     * Component or information displayed to the left of the image when in the large variant.
     */
    contentLeft?: React.ReactNode;
    /**
     * Component or information displayed to the right of the children and title content when in the large variant.
     */
    contentRight?: React.ReactNode;
    /**
     * A sticker, such as a date or difficulty, that sits above the children in the large variant and shifts it's placement higher when in small variant or when the large variant viewport has a mobile viewport.
     */
    stickerContent?: React.ReactNode;
} & SVComponentWithChildrenAndRef & React.HTMLAttributes<HTMLDivElement>;
/**
 * The `LEOSlideLayout` component handles the layout of the LEO Slides.
 */
declare const LEOSlideLayout: ({ id, title, link, assets, contentLeft, contentRight, stickerContent, favoritesKey, hasTripBuilder, heading, className, children, ...otherProps }: LEOSlideLayoutProps) => React.JSX.Element;
export default LEOSlideLayout;
