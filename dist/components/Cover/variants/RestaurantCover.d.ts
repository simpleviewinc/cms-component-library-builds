import React from 'react';
import { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface RestaurantCoverProps extends CoverLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'category' | 'region' | 'rating' | 'price'> {
}
declare const RestaurantCover: ({ heading, className, favoritesKey, category, region, rating, price, ref, ...otherProps }: RestaurantCoverProps) => React.JSX.Element;
export default RestaurantCover;
