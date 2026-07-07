import React from 'react';
import { PostcardLayoutProps } from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface RestaurantPostcardProps extends PostcardLayoutProps, Pick<SVSharedCollectionTypeBase, 'category' | 'region' | 'rating' | 'price'> {
}
declare const RestaurantPostcard: ({ heading, className, favoritesKey, category, region, rating, price, ref, ...otherProps }: RestaurantPostcardProps) => React.JSX.Element;
export default RestaurantPostcard;
