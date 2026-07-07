import React from 'react';
import { ImageTidbitLayoutTemplateProps } from './ImageTidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface OfferImageTidbitProps extends ImageTidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'listing' | 'startDate' | 'endDate'> {
}
declare const OfferImageTidbit: ({ heading, className, favoritesKey, listing, startDate, endDate, ref, ...otherProps }: OfferImageTidbitProps) => React.JSX.Element;
export default OfferImageTidbit;
