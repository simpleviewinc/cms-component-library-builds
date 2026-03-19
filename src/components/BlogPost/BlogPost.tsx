import React, { useEffect, useState, useRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { CategoryType } from '../../types/data-types';
import { getClasses } from '../../lib/componentLib';
import { useBoundingClientRect } from '../../hooks';
import ImageBox, { type ImageBoxProps } from '../ImageBox';
import AvatarGroup, { type AvatarGroupProps } from '../AvatarGroup';
import ShareButton, { type ShareButtonProps } from '../ShareButton';
import YouMayAlsoLike, {
	type YouMayAlsoLikeProps,
} from '../YouMayAlsoLike';
import styles from './BlogPost.module.css';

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
const BlogPost = ({
	title,
	description,
	categories,
	updated,
	avatarGroupProps,
	imageBoxProps,
	shareButtonProps,
	tags,
	relatedBlogProps,
	avatarDateLocale,
	children,
	className = '',
	ref,
	...otherProps
}: BlogPostProps) => {
	const classes = getClasses({
		classes: ['blog-post', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const clientRef = useRef<HTMLDivElement>(null);
	const instanceRef = (ref ||
		clientRef) as React.RefObject<HTMLDivElement>;
	const clientBounds = useBoundingClientRect(instanceRef);
	const [shareText, setShareText] = useState<string | undefined>(
		shareButtonProps?.buttonText,
	);
	const [avatarSize, setAvatarSize] =
		useState<AvatarGroupProps['sizeVariant']>('md');

	useEffect(() => {
		if (clientBounds && clientBounds?.width > 600) {
			setAvatarSize('lg');
			setShareText('Share');
		} else {
			setAvatarSize('md');
			setShareText(undefined);
		}
	}, [clientBounds]);

	let avatarSubtitle;
	if (updated) {
		let localeString;
		if (avatarDateLocale?.locales !== undefined) {
			localeString = avatarDateLocale?.locales;
		} else {
			localeString = window.navigator?.language || 'en-US';
		}
		let localeOptions;
		if (avatarDateLocale?.options !== undefined) {
			localeOptions = avatarDateLocale?.options;
		} else {
			localeOptions = {
				dateStyle: 'medium',
			} as Intl.DateTimeFormatOptions;
		}
		avatarSubtitle = `${new Date(updated).toLocaleDateString(
			localeString,
			localeOptions,
		)}`;
	}

	return (
		<ErrorBoundary name='BlogPost'>
			<div
				ref={instanceRef}
				className={classes}
				{...otherProps}
			>
				<div className={styles.header}>
					<p className={styles.subtitle}>
						{categories?.[0].title}
					</p>
					<h1 className={styles.title}>{title}</h1>

					<div className={styles['header-info']}>
						{avatarGroupProps && (
							<AvatarGroup
								sizeVariant={
									avatarGroupProps.sizeVariant ??
									avatarSize
								}
								link={avatarGroupProps?.link}
								aria-label={
									avatarGroupProps?.['aria-label'] ||
									`Author: ${avatarGroupProps?.headerText}`
								}
								headerText={
									avatarGroupProps?.headerText
								}
								subHeaderText={
									avatarGroupProps?.subHeaderText ||
									avatarSubtitle
								}
								avatarData={avatarGroupProps.avatarData}
							/>
						)}
						<ShareButton
							colorVariant={
								shareButtonProps?.colorVariant ??
								'light'
							}
							popoverArgs={
								shareButtonProps?.popoverArgs || {
									placement: {
										anchor: 'relative',
										position: 'bottom',
										alignment: 'end',
										gap: 5,
									},
									dismiss: 'auto',
								}
							}
							buttonIcon={shareButtonProps?.buttonIcon}
							buttonText={shareText}
						/>
					</div>
				</div>
				{imageBoxProps && (
					<ImageBox
						className={styles['image-box']}
						{...imageBoxProps}
						fullwidth
						caption={
							imageBoxProps?.caption ??
							imageBoxProps.image.caption
						}
					/>
				)}
				<div className={styles.content}>
					{description && !children && (
						<div
							className={styles['dangerous-content']}
							data-inner-html
							// eslint-disable-next-line react/no-danger
							dangerouslySetInnerHTML={{
								__html: description,
							}}
						/>
					)}
					{children && (
						<div className={styles['children-content']}>
							{children}
						</div>
					)}
				</div>
				<div className={styles.footer}>
					<div>
						<div className={styles.divider} />
						<div className={styles['category-tag']}>
							<p className={styles.category}>
								<span className={styles['span-key']}>
									Categories:{' '}
								</span>
								{categories
									?.map((cat) => cat.title)
									.join(', ')}
							</p>
							<p className={styles.tag}>
								<span className={styles['span-key']}>
									Tags:{' '}
								</span>
								{tags
									?.map((tag) => tag.title)
									.join(', ')}
							</p>
						</div>
					</div>
					{relatedBlogProps && (
						<YouMayAlsoLike
							className={styles.related}
							{...relatedBlogProps}
							fullwidth
						/>
					)}
				</div>
			</div>
		</ErrorBoundary>
	);
};
export default BlogPost;
