import React from 'react';
import { PostcardLayoutProps } from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface EventPostcardProps extends PostcardLayoutProps, Pick<SVSharedCollectionTypeBase, 'category' | 'venue' | 'nextDate'> {
}
declare const EventPostcard: ({ heading, className, favoritesKey, category, venue, nextDate, ref, ...otherProps }: EventPostcardProps) => React.JSX.Element;
export default EventPostcard;
