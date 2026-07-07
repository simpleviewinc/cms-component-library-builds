import React from 'react';
import { CardLayoutTemplateProps } from './CardLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface MediaGalleryCardProps extends CardLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'description' | 'albumCount'> {
}
declare const MediaGalleryCard: ({ albumCount, description, heading, className, ref, ...otherProps }: MediaGalleryCardProps) => React.JSX.Element;
export default MediaGalleryCard;
