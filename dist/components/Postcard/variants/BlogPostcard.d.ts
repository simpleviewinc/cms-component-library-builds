import React from 'react';
import { PostcardLayoutProps } from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface BlogPostcardProps extends PostcardLayoutProps, Pick<SVSharedCollectionTypeBase, 'category' | 'teaser'> {
}
declare const BlogPostcard: ({ heading, className, category, teaser, ref, ...otherProps }: BlogPostcardProps) => React.JSX.Element;
export default BlogPostcard;
