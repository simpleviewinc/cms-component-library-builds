import React from 'react';
import { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface TourTidbitProps extends TidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'duration'> {
}
declare const TourTidbit: ({ heading, className, duration, ref, ...otherProps }: TourTidbitProps) => React.JSX.Element;
export default TourTidbit;
