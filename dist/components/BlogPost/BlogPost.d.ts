import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { CategoryType } from '../../types/data-types';
import { type ImageBoxProps } from '../ImageBox';
import { type AvatarGroupProps } from '../AvatarGroup';
import { type ShareButtonProps } from '../ShareButton';
import { type YouMayAlsoLikeProps } from '../YouMayAlsoLike';
export type BlogPostProps = {
    /**
     * Blog title.
     */
    title: string;
    /**
     * Blog description.
     */
    description?: string;
    /**
     * Blog categories.
     */
    categories?: CategoryType[];
    /**
     * Blog updated date as a string.
     */
    updated?: string;
    /**
     * Tags relating to the blog post.
     */
    tags?: CategoryType[];
    /**
     * ImageBox props for header image.
     */
    imageBoxProps?: ImageBoxProps;
    /**
     * Overrides for the share button.
     */
    shareButtonProps?: ShareButtonProps;
    /**
     * An array of related posts.
     */
    relatedBlogProps?: YouMayAlsoLikeProps;
    /**
     * AvatarGroup props for author image and content.
     */
    avatarGroupProps?: AvatarGroupProps;
    /**
     * Overrides for the date format in the avatar subtitle.
     */
    avatarDateLocale?: {
        locales?: Intl.LocalesArgument;
        options?: Intl.DateTimeFormatOptions;
    };
} & SVComponentWithChildrenAndRef;
/**
 * The blog post content.
 */
declare const BlogPost: ({ title, description, categories, updated, avatarGroupProps, imageBoxProps, shareButtonProps, tags, relatedBlogProps, avatarDateLocale, children, className, ref, ...otherProps }: BlogPostProps) => React.JSX.Element;
export default BlogPost;
