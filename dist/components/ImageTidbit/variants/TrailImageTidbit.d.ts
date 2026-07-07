import React from 'react';
import { ImageTidbitLayoutTemplateProps } from './ImageTidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface TrailImageTidbitProps extends ImageTidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'region' | 'distance'> {
}
declare const TrailImageTidbit: ({ heading, className, favoritesKey, region, distance, ref, ...otherProps }: TrailImageTidbitProps) => React.JSX.Element;
export default TrailImageTidbit;
