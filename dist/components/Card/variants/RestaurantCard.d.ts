import React from 'react';
import { CardLayoutTemplateProps } from './CardLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface RestaurantCardProps extends CardLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'region' | 'rating' | 'category' | 'price'> {
}
declare const RestaurantCard: ({ region, rating, category, price, heading, favoritesKey, className, ref, ...otherProps }: RestaurantCardProps) => React.JSX.Element;
export default RestaurantCard;
