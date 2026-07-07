import React from 'react';
import { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import type { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface MediaGalleryCoverProps extends CoverLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'description' | 'albumCount'> {
}
declare const MediaGalleryCover: ({ heading, className, albumCount, description, ref, ...otherProps }: MediaGalleryCoverProps) => React.JSX.Element;
export default MediaGalleryCover;
