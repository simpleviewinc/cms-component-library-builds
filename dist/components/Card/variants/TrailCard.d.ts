import React from 'react';
import { CardLayoutTemplateProps } from './CardLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface TrailCardProps extends CardLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'difficulty' | 'region' | 'distance'> {
}
declare const TrailCard: ({ difficulty, region, distance, favoritesKey, heading, className, ref, ...otherProps }: TrailCardProps) => React.JSX.Element;
export default TrailCard;
