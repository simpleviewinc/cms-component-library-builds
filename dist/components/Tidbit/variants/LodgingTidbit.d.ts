import React from 'react';
import { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface LodgingTidbitProps extends TidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'rating' | 'category'> {
}
declare const LodgingTidbit: ({ heading, className, category, rating, ref, ...otherProps }: LodgingTidbitProps) => React.JSX.Element;
export default LodgingTidbit;
