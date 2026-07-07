import React from 'react';
import { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface TrailCoverProps extends CoverLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'difficulty' | 'region' | 'distance'> {
}
declare const TrailCover: ({ heading, className, favoritesKey, region, distance, difficulty, ref, ...otherProps }: TrailCoverProps) => React.JSX.Element;
export default TrailCover;
