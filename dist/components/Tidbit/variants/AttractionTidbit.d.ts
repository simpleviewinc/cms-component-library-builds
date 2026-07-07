import React from 'react';
import { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface AttractionTidbitProps extends TidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'region' | 'rating'> {
}
declare const AttractionTidbit: ({ heading, className, region, rating, ref, ...otherProps }: AttractionTidbitProps) => React.JSX.Element;
export default AttractionTidbit;
