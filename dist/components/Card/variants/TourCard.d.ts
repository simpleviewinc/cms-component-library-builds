import React from 'react';
import { CardLayoutTemplateProps } from './CardLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface TourCardProps extends CardLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'region' | 'category' | 'rating' | 'duration'> {
}
declare const TourCard: ({ region, category, duration, favoritesKey, heading, className, ref, ...otherProps }: TourCardProps) => React.JSX.Element;
export default TourCard;
