import React from 'react';
import { ImageTidbitLayoutTemplateProps } from './ImageTidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface LodgingImageTidbitProps extends ImageTidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'rating' | 'category'> {
}
declare const LodgingImageTidbit: ({ heading, className, favoritesKey, rating, category, ref, ...otherProps }: LodgingImageTidbitProps) => React.JSX.Element;
export default LodgingImageTidbit;
