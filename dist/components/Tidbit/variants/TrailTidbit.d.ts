import React from 'react';
import { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface TrailTidbitProps extends TidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'difficulty'> {
}
declare const TrailTidbit: ({ heading, className, difficulty, ref, ...otherProps }: TrailTidbitProps) => React.JSX.Element;
export default TrailTidbit;
