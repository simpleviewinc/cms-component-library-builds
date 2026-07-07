import React from 'react';
import { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface RestaurantTidbitProps extends TidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'category' | 'rating'> {
}
declare const RestaurantTidbit: ({ heading, className, category, rating, ref, ...otherProps }: RestaurantTidbitProps) => React.JSX.Element;
export default RestaurantTidbit;
