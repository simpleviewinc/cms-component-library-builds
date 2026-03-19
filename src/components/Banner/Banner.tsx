import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import {
	SVComponentWithRef,
	HeadingType,
	ImageType,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import DateComponent from '../Date';
import Link, { LinkAsset, WrapLink } from '../Link';
import LineClamp from '../LineClamp';
import { Text } from '../Text';
import styles from './Banner.module.css';

export type BannerSlideProps = {
	/**
	 * Sets the banner title.
	 */
	title?: string;
	/**
	 * The image to render (MediaType format with sources)
	 */
	image: ImageType;
	/**
	 * Sets the banner link, resulting in a call to action button.
	 */
	link?: LinkAsset;
	/**
	 * Sets the button text of the banner.
	 */
	buttonText?: string;
	/**
	 * Sets the banner description.
	 */
	description?: string;
	/**
	 * Sets the banner display date.
	 */
	displayDate?: string;
	/**
	 * Determines the heading tag of the banners title.
	 */
	heading?: HeadingType;
};

export type BannerProps = {
	/**
	 * Remove the default max width and inline padding.
	 */
	fullwidth?: boolean;
} & BannerSlideProps &
	SVComponentWithRef<'article'>;

/**
 * The `Banner` component displays an image and information together in set layouts.
 *
 * The following are some classes and CSS variables can be utilized for easy conditional rendering / to override default styles:
 * - `.image-wrapper` class for the image.
 * - `.content-wrapper` class for the text content.
 *
 *
 * - `--display-banner-override` overrides the display type of the entire banner.
 * - `--grid-template-columns-banner` overrides the grid template columns of the entire banner.
 * - `--grid-template-rows-banner` overrides the grid template rows of the entire banner.
 * - `--gap-banner` overrides the gap of the entire banner.
 * - `--banner-padding-inline-override` overrides the inline padding of the entire banner when not set to `fullwidth`.
 * - `--banner-max-width-override` overrides the max-width of the entire banner when not set to `fullwidth`.
 *
 *
 * - `--grid-row-content` overrides grid row for the content.
 * - `--grid-column-content` overrides grid column for the content.
 *
 *
 * - `--grid-row-image` overrides grid row for the image.
 * - `--grid-column-image` overrides grid column for the image.
 * - `--width-image-wrapper` overrides width for the image.
 * - `--border-radius-image` overrides border radius for the image.
 *
 *
 * - `--font-size-title-override` overrides font size of the title.
 * - `--line-height-title-override` overrides line height of the title.
 * - `--letter-spacing-title-override` overrides letter spacing of the title.
 *
 *
 * - `--font-size-description-override` overrides font size of the description.
 * - `--line-height-description-override` overrides line height of the description.
 * - `--letter-spacing-description-override` overrides letter spacing of the description.
 */

const Banner = ({
	title,
	image,
	link,
	description,
	displayDate,
	heading = 3,
	fullwidth,
	buttonText,
	className = '',
	ref,
	...args
}: BannerProps) => {
	const classes = getClasses({
		classes: [
			'banner',
			fullwidth ? 'full-width' : 'contained-width',
			displayDate !== undefined ? 'with-date' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Banner'>
			<article
				ref={ref}
				className={classes}
				{...args}
			>
				<div className={styles['content-wrapper']}>
					{displayDate !== undefined && (
						<div
							className={`${styles['date-wrapper']} ${styles['non-mobile-view']}`}
						>
							<DateComponent
								className={styles['date-box']}
								variant='sticker'
								sizeVariant='sm'
								date={displayDate}
							/>
						</div>
					)}
					<WrapLink
						className={styles['title-wraplink']}
						link={
							!buttonText && link?.url
								? { url: link?.url }
								: undefined
						}
					>
						<Text
							className={styles.title}
							as={`h${heading}`}
							weight='semibold'
							variant='displayXs'
						>
							{title}
						</Text>
					</WrapLink>
					<LineClamp
						className={styles['description-wrapper']}
						maxLine={5}
					>
						<Text
							className={styles.description}
							variant='bodySm'
							weight='regular'
						>
							{description}
						</Text>
					</LineClamp>
					{buttonText && link?.url !== undefined && (
						<Link
							className={styles['banner-link-btn']}
							to={{ url: link.url }}
							variant='primary'
							size='medium'
						>
							<span>{buttonText}</span>
						</Link>
					)}
				</div>
				<div className={styles['image-wrapper']}>
					<Image
						className={styles['img-cont']}
						sources={image.sources}
						defaultSource={image.defaultSource}
						altText={image.altText}
						id={image.id}
					/>
				</div>
				{displayDate !== undefined && (
					<div
						className={`${styles['date-wrapper']} ${styles['mobile-view']}`}
					>
						<DateComponent
							className={styles['date-box']}
							variant='sticker'
							sizeVariant='sm'
							date={displayDate}
						/>
					</div>
				)}
			</article>
		</ErrorBoundary>
	);
};

export default Banner;
