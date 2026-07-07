import React from 'react';
import { SVComponentWithChildrenAndRef, SVSharedCollectionTypeBase } from '../../../types/shared';
import { TextStyleVariants } from '../../Text';
export type ImageTidbitLayoutTemplateProps = Pick<SVSharedCollectionTypeBase, 'title' | 'link' | 'heading' | 'id' | 'favoritesKey' | 'asset' | 'nextDate' | 'hasTripBuilder'> & {
    /**
     * Determines the size of the title, which will be larger for nav items
     */
    titleSize?: keyof typeof TextStyleVariants;
} & SVComponentWithChildrenAndRef<'article'>;
declare const ImageTidbitLayoutTemplate: ({ id, title, link, asset, nextDate, favoritesKey, hasTripBuilder, heading, titleSize, children, className, ref, ...otherProps }: ImageTidbitLayoutTemplateProps) => React.JSX.Element;
export default ImageTidbitLayoutTemplate;
