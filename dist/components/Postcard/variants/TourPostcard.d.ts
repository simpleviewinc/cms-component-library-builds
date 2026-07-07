import React from 'react';
import { PostcardLayoutProps } from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface TourPostcardProps extends PostcardLayoutProps, Pick<SVSharedCollectionTypeBase, 'category' | 'region' | 'duration'> {
}
declare const TourPostcard: ({ heading, className, favoritesKey, category, region, duration, ref, ...otherProps }: TourPostcardProps) => React.JSX.Element;
export default TourPostcard;
