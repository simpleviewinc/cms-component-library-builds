import React from 'react';
import { CardLayoutTemplateProps } from './CardLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface BlogCardProps extends CardLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'category' | 'teaser'> {
}
declare const BlogCard: ({ category, teaser, heading, className, ref, ...otherProps }: BlogCardProps) => React.JSX.Element;
export default BlogCard;
