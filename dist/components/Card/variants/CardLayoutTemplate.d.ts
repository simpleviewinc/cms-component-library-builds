import React from 'react';
import { SVComponentWithChildrenAndRef, SVSharedCollectionTypeBase } from '../../../types/shared';
export type CardLayoutTemplateProps = Pick<SVSharedCollectionTypeBase, 'title' | 'link' | 'heading' | 'id' | 'asset' | 'favoritesKey' | 'hasTripBuilder' | 'sponsored' | 'sticker' | 'credit' | 'photoCredit' | 'hidePhotoCreditIcon'> & SVComponentWithChildrenAndRef<'article'>;
declare const CardLayoutTemplate: ({ asset, id, link, title, favoritesKey, sponsored, hasTripBuilder, heading, className, sticker, credit, photoCredit, hidePhotoCreditIcon, children, ref, ...otherProps }: CardLayoutTemplateProps) => React.JSX.Element;
export default CardLayoutTemplate;
