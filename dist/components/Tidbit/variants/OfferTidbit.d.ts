import React from 'react';
import { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface OfferTidbitProps extends TidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'listing' | 'startDate' | 'endDate'> {
}
declare const OfferTidbit: ({ heading, className, listing, startDate, endDate, ref, ...otherProps }: OfferTidbitProps) => React.JSX.Element;
export default OfferTidbit;
