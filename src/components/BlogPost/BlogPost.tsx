import React, { useEffect, useState, useRef, forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { useBoundingClientRect } from '../../hooks';
import { type BlogDetailType } from '../../types/blog/BlogDetailType';
import ImageBox, { type ImageBoxProps } from '../ImageBox';
import AvatarGroup, { type AvatarGroupProps } from '../AvatarGroup';
import ShareButton, { type ShareButtonProps } from '../ShareButton';
import YouMayAlsoLike, {
	type YouMayAlsoLikeProps,
} from '../YouMayAlsoLike';
import styles from './BlogPost.module.css';

export type BlogPostProps = {
	/**
	 * Blog data.
	 */
	data: BlogDetailType;
	/**
	 * ImageBox props override.
	 */
	imageBoxProps?: Partial<ImageBoxProps>;
	/**
	 * Overrides for the share button.
	 */
	shareButtonProps?: ShareButtonProps;
	/**
	 * An array of related posts.
	 */
	relatedBlogProps?: YouMayAlsoLikeProps;
	/**
	 * Default asset for avatar images.
	 */
	avatarDefaultAsset?: AvatarGroupProps['avatarData']['avatarDefaultAsset'];
	/**
	 * Avatar size override. Will default to `md` at mobile and `lg` at larger screen sizes.
	 */
	avatarSizeVariant?: AvatarGroupProps['sizeVariant'];
	/**
	 * Overrides for the date format in the avatar subtitle.
	 */
	avatarDateLocale?: {
		locales?: Intl.LocalesArgument;
		options?: Intl.DateTimeFormatOptions;
	};
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The blog post content.
 */
const BlogPost = forwardRef<HTMLDivElement, BlogPostProps>(
	function BlogPost(
		{
			data,
			imageBoxProps,
			shareButtonProps,
			avatarDefaultAsset,
			avatarSizeVariant,
			relatedBlogProps,
			avatarDateLocale,
			children,
			className = '',
			...otherProps
		},
		ref,
	) {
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
			useState<BlogPostProps['avatarSizeVariant']>('md');

		useEffect(() => {
			if (clientBounds && clientBounds?.width > 600) {
				setAvatarSize('lg');
				setShareText('Share');
			} else {
				setAvatarSize('md');
				setShareText(undefined);
			}
		}, [clientBounds]);

		let imageBoxImage;
		if (imageBoxProps?.image) {
			imageBoxImage = imageBoxProps?.image;
		} else if (data.image) {
			imageBoxImage = data.image;
		}

		let avatarSubtitle;
		if (data.updated) {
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
			avatarSubtitle = `${new Date(
				data.updated,
			).toLocaleDateString(localeString, localeOptions)}`;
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
							{data.categories?.[0].title}
						</p>
						<h1 className={styles.title}>{data.title}</h1>

						<div className={styles['header-info']}>
							<AvatarGroup
								sizeVariant={
									avatarSizeVariant ?? avatarSize
								}
								link={
									data.author?.url
										? {
												url: data.author.url,
												target: '_self',
										  }
										: undefined
								}
								aria-label={`Author: ${data.author?.name}`}
								headerText={data.author?.name}
								subHeaderText={avatarSubtitle}
								avatarData={{
									avatarAsset:
										data.author?.image
											?.resource_raw &&
										data.author?.image,
									avatarDefaultAsset,
								}}
							/>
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
								buttonIcon={
									shareButtonProps?.buttonIcon
								}
								buttonText={shareText}
							/>
						</div>
					</div>
					{imageBoxImage && (
						<ImageBox
							className={styles['image-box']}
							{...imageBoxProps}
							fullwidth
							image={imageBoxImage}
							caption={
								imageBoxProps?.caption ??
								data.image?.title
							}
							aspectRatio={
								imageBoxProps?.aspectRatio ?? [342, 198]
							}
							sizes={
								imageBoxProps?.sizes ?? [
									{
										minScreenWidth: '1000px',
										width: 1400,
										aspect: 1080 / 603,
									},
									{
										minScreenWidth: '600px',
										width: 1000,
										aspect: 754 / 419,
									},
								]
							}
						/>
					)}
					<div className={styles.content}>
						{data.description && !children && (
							<div
								className={styles['dangerous-content']}
								data-inner-html
								// eslint-disable-next-line react/no-danger
								dangerouslySetInnerHTML={{
									__html: data.description,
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
									<span
										className={styles['span-key']}
									>
										Categories:{' '}
									</span>
									{data.categories
										?.map((cat) => cat.title)
										.join(', ')}
								</p>
								<p className={styles.tag}>
									<span
										className={styles['span-key']}
									>
										Tags:{' '}
									</span>
									{data.tags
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
	},
);

export default BlogPost;
