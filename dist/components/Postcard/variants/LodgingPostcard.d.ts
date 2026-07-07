import React from 'react';
import { PostcardLayoutProps } from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface LodgingPostcardProps extends PostcardLayoutProps, Pick<SVSharedCollectionTypeBase, 'region' | 'rating' | 'category'> {
}
declare const LodgingPostcard: ({ heading, className, favoritesKey, region, rating, category, ref, ...otherProps }: LodgingPostcardProps) => React.JSX.Element;
export default LodgingPostcard;
