import React from 'react';
import { ImageTidbitLayoutTemplateProps } from './ImageTidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface RestaurantImageTidbitProps extends ImageTidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'category' | 'rating' | 'price'> {
}
declare const RestaurantImageTidbit: ({ heading, className, favoritesKey, category, rating, price, ref, ...otherProps }: RestaurantImageTidbitProps) => React.JSX.Element;
export default RestaurantImageTidbit;
