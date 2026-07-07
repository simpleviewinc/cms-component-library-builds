import React from 'react';
import { SVComponentWithChildrenAndRef, SVSharedCollectionTypeBase } from '../../../types/shared';
export type CoverLayoutTemplateProps = Pick<SVSharedCollectionTypeBase, 'title' | 'link' | 'heading' | 'id' | 'asset' | 'favoritesKey' | 'hasTripBuilder' | 'sticker'> & SVComponentWithChildrenAndRef<'article'>;
declare const CoverLayoutTemplate: ({ asset, id, link, title, favoritesKey, hasTripBuilder, heading, sticker, className, style, children, ref, ...otherProps }: CoverLayoutTemplateProps) => React.JSX.Element;
export default CoverLayoutTemplate;
