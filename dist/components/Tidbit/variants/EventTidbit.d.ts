import React from 'react';
import { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface EventTidbitProps extends TidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'startDate' | 'endDate' | 'venue'> {
}
declare const EventTidbit: ({ heading, className, startDate, endDate, venue, ref, ...otherProps }: EventTidbitProps) => React.JSX.Element;
export default EventTidbit;
