import React from 'react';
import { ImageTidbitLayoutTemplateProps } from './ImageTidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface TourImageTidbitProps extends ImageTidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'region' | 'duration'> {
}
declare const TourImageTidbit: ({ heading, className, favoritesKey, region, duration, ref, ...otherProps }: TourImageTidbitProps) => React.JSX.Element;
export default TourImageTidbit;
