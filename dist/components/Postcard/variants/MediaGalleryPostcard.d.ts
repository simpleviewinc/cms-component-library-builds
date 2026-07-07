import React from 'react';
import { PostcardLayoutProps } from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface MediaGalleryPostcardProps extends PostcardLayoutProps, Pick<SVSharedCollectionTypeBase, 'albumCount' | 'description'> {
}
declare const MediaGalleryPostcard: ({ heading, className, albumCount, description, ref, ...otherProps }: MediaGalleryPostcardProps) => React.JSX.Element;
export default MediaGalleryPostcard;
