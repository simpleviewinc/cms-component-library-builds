import React from 'react';
import { CardLayoutTemplateProps } from './CardLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface LodgingCardProps extends CardLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'region' | 'category' | 'rating'> {
}
declare const LodgingCard: ({ category, rating, region, credit, favoritesKey, className, ref, ...otherProps }: LodgingCardProps) => React.JSX.Element;
export default LodgingCard;
