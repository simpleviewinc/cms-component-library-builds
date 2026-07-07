import React from 'react';
import { ImageTidbitLayoutTemplateProps } from './ImageTidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface AttractionImageTidbitProps extends ImageTidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'region' | 'rating'> {
}
declare const AttractionImageTidbit: ({ heading, className, favoritesKey, region, rating, ref, ...otherProps }: AttractionImageTidbitProps) => React.JSX.Element;
export default AttractionImageTidbit;
