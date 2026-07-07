import React from 'react';
import { CardLayoutTemplateProps } from './CardLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface AttractionCardProps extends CardLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'region' | 'category' | 'rating'> {
}
declare const AttractionCard: ({ region, category, rating, favoritesKey, heading, className, ref, ...otherProps }: AttractionCardProps) => React.JSX.Element;
export default AttractionCard;
