import React from 'react';
import { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import type { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface OfferCoverProps extends CoverLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'listing' | 'startDate' | 'endDate'> {
}
declare const OfferCover: ({ heading, className, favoritesKey, listing, startDate, endDate, ref, ...otherProps }: OfferCoverProps) => React.JSX.Element;
export default OfferCover;
