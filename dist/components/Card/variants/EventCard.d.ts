import React from 'react';
import { CardLayoutTemplateProps } from './CardLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface EventCardProps extends CardLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'nextDate' | 'category' | 'venue'> {
}
declare const EventCard: ({ nextDate, category, venue, favoritesKey, heading, className, ref, ...otherProps }: EventCardProps) => React.JSX.Element;
export default EventCard;
