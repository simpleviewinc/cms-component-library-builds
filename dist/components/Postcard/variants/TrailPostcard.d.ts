import React from 'react';
import { PostcardLayoutProps } from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface TrailPostcardProps extends PostcardLayoutProps, Pick<SVSharedCollectionTypeBase, 'difficulty' | 'region' | 'distance'> {
}
declare const TrailPostcard: ({ heading, className, favoritesKey, difficulty, region, distance, ref, ...otherProps }: TrailPostcardProps) => React.JSX.Element;
export default TrailPostcard;
