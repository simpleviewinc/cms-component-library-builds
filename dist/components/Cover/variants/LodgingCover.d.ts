import React from 'react';
import { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import type { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface LodgingCoverProps extends CoverLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'region' | 'rating' | 'category'> {
}
declare const LodgingCover: ({ heading, className, favoritesKey, region, rating, category, ref, ...otherProps }: LodgingCoverProps) => React.JSX.Element;
export default LodgingCover;
