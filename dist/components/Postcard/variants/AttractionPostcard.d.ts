import React from 'react';
import { PostcardLayoutProps } from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface AttractionPostcardProps extends PostcardLayoutProps, Pick<SVSharedCollectionTypeBase, 'region' | 'rating' | 'category'> {
}
declare const AttractionPostcard: ({ heading, className, favoritesKey, region, rating, category, ref, ...otherProps }: AttractionPostcardProps) => React.JSX.Element;
export default AttractionPostcard;
