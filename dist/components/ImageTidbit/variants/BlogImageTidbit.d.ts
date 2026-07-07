import React from 'react';
import { ImageTidbitLayoutTemplateProps } from './ImageTidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface BlogImageTidbitProps extends ImageTidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'teaser'> {
}
declare const BlogImageTidbit: ({ heading, className, teaser, ref, ...otherProps }: BlogImageTidbitProps) => React.JSX.Element;
export default BlogImageTidbit;
