import React from 'react';
import { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface AttractionCoverProps extends CoverLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'region' | 'rating' | 'category'> {
}
declare const AttractionCover: ({ heading, className, favoritesKey, region, rating, category, ref, ...otherProps }: AttractionCoverProps) => React.JSX.Element;
export default AttractionCover;
