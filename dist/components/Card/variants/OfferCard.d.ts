import React from 'react';
import { CardLayoutTemplateProps } from './CardLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface OfferCardProps extends CardLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'listing' | 'startDate' | 'endDate'> {
}
declare const OfferCard: ({ listing, startDate, endDate, favoritesKey, heading, className, ref, ...otherProps }: OfferCardProps) => React.JSX.Element;
export default OfferCard;
