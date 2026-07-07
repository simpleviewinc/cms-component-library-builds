import React from 'react';
import { ImageTidbitLayoutTemplateProps } from './ImageTidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface MediaGalleryImageTidbitProps extends ImageTidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'albumCount' | 'description'> {
}
declare const MediaGalleryImageTidbit: ({ heading, className, albumCount, description, ref, ...otherProps }: MediaGalleryImageTidbitProps) => React.JSX.Element;
export default MediaGalleryImageTidbit;
