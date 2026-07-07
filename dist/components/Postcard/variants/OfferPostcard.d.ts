import React from 'react';
import { PostcardLayoutProps } from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface OfferPostcardProps extends PostcardLayoutProps, Pick<SVSharedCollectionTypeBase, 'listing' | 'startDate' | 'endDate'> {
}
declare const OfferPostcard: ({ heading, className, favoritesKey, listing, startDate, endDate, ref, ...otherProps }: OfferPostcardProps) => React.JSX.Element;
export default OfferPostcard;
