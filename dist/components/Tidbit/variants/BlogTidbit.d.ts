import React from 'react';
import { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface BlogTidbitProps extends TidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'category'> {
}
declare const BlogTidbit: ({ heading, className, category, ref, ...otherProps }: BlogTidbitProps) => React.JSX.Element;
export default BlogTidbit;
