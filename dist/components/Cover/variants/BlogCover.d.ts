import React from 'react';
import { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface BlogCoverProps extends CoverLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'category'> {
}
declare const BlogCover: ({ heading, className, category, ref, ...otherProps }: BlogCoverProps) => React.JSX.Element;
export default BlogCover;
