import React from 'react';
import { ImageType, SVSharedCollectionTypeBase, SVComponentWithChildrenAndRef } from '../../../../types/shared';
import { ShareButtonProps } from '../../../ShareButton';
export type LEOHeaderLayoutProps = Pick<SVSharedCollectionTypeBase, 'id' | 'favoritesKey' | 'title'> & {
    /**
     * Sets the image that displays in the header.
     * If no asset is provided, the main image will be taken
     * from sliderMedia if possible.
     */
    asset?: ImageType;
    /**
     * The aspect ratio of the main image
     */
    aspectRatio?: number;
    /**
     * Array of images or videos that will display in a Lightbox.
     */
    media?: ImageType[];
    /**
     * Props to pass down to the share button
     */
    shareButtonProps?: Partial<ShareButtonProps>;
} & SVComponentWithChildrenAndRef & React.HtmlHTMLAttributes<HTMLDivElement>;
declare const LEOHeaderLayout: ({ media, id, favoritesKey, asset, aspectRatio, title, shareButtonProps, style, children, className, ref, ...otherProps }: LEOHeaderLayoutProps) => React.JSX.Element;
export default LEOHeaderLayout;
