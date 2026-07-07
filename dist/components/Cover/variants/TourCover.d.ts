import React from 'react';
import { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface TourCoverProps extends CoverLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'category' | 'region' | 'duration'> {
}
declare const TourCover: ({ heading, className, favoritesKey, category, region, duration, ref, ...otherProps }: TourCoverProps) => React.JSX.Element;
export default TourCover;
