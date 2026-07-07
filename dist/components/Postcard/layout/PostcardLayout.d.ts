import React from 'react';
import { SVSharedCollectionTypeBase, SVComponentWithChildrenAndRef } from '../../../types/shared';
export type PostcardLayoutProps = Pick<SVSharedCollectionTypeBase, 'title' | 'link' | 'heading' | 'id' | 'credit' | 'asset' | 'favoritesKey' | 'hasTripBuilder' | 'sponsored' | 'hidePhotoCreditIcon'> & {
    /**
     * Tuple to set the aspect ratio, `[width, height]`
     */
    imageAspectRatio?: [number, number];
    /**
     * Determines if the photo credit should be displayed
     */
    hidePhotoCredit?: boolean;
    /**
     * Component or information displayed to the left of the image when in the large variant.
     */
    contentLeft?: React.ReactNode;
    /**
     * Component or information displayed to displaay on top of the picture.
     */
    stickerOverlay?: React.ReactNode;
    /**
     * Subtitle displayed
     */
    subtitle?: React.ReactNode;
} & SVComponentWithChildrenAndRef;
/**
 * The `PostcardLayout` component handles the layout of the Postcards.
 */
declare const PostcardLayout: ({ id, title, link, credit, asset, favoritesKey, hasTripBuilder, sponsored, heading, hidePhotoCredit, hidePhotoCreditIcon, contentLeft, stickerOverlay: pictureContent, subtitle, className, children, ref, ...args }: PostcardLayoutProps) => React.JSX.Element;
export default PostcardLayout;
