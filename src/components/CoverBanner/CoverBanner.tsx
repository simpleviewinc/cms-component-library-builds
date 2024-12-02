import React, { forwardRef, useId } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent, HeadingType } from '../../types/shared';
import { CollectionsType } from '../../types/collections/CollectionsType';
import { getClasses } from '../../lib/componentLib';
import { useCloudinaryAsset, GenerateSourcesProps } from '../../hooks';
import Image from '../Image';
import DateComponent from '../Date';
import Link, { WrapLink } from '../Link';
import LineClamp from '../LineClamp';
import { Text } from '../Text';
import styles from './CoverBanner.module.css';

export type CoverBannerProps = {
	/**
	 * Sets the slide data.
	 */
	data: CollectionsType;
	/**
	 * An override for the default size of the image.
	 */
	defaultSize?: GenerateSourcesProps['defaultSize'];
	/**
	 * An override for the breakpoint sizes of the image.
	 */
	sizes?: GenerateSourcesProps['sizes'];
	/**
	 * Determines the heading tag of the banners title.
	 */
	heading?: HeadingType;
	/**
	 * Remove the default max width and inline padding.
	 */
	fullwidth?: boolean;
	/**
	 * Sets the button text of the banner.
	 */
	buttonText?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * The `CoverBanner` component displays an image and information together in set layouts.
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
 * - `--border-radius-content` overrides the border radius of the content for the cover variant.
 * - `--margin-inline-content` & `--margin-inline-content` overrides the margin of the content for the cover variant.
 * - `--padding-content` overrides the padding of the content for the cover variant.
 * - `--align-self-content` overrides the alignment of the content in the grid for the cover variant.
 * - `--justify-self-content` overrides the justification of the content in the grid for the cover variant.
 * - `--max-width-content` overrides the max-width of the content in the grid for the cover variant.
 * - `--background-color-content` overrides the background color of the content for the cover variant.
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

const CoverBanner = forwardRef<HTMLElement, CoverBannerProps>(
	function CoverBanner(
		{
			data,
			heading = 3,
			fullwidth,
			buttonText,
			defaultSize,
			sizes,
			className = '',
			...args
		},
		ref,
	) {
		let displayDate: string | undefined;
		if ('nextDate' in data && data.nextDate) {
			displayDate = data.nextDate;
		} else if ('startDate' in data && data.startDate) {
			displayDate = data.startDate;
		} else if ('endDate' in data && data.endDate) {
			displayDate = data.endDate;
		}
		const classes = getClasses({
			classes: [
				'cover-banner',
				fullwidth ? 'full-width' : 'contained-width',
				displayDate !== undefined ? 'with-date' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		let assetSource = '';
		let assetFormat: 'jpg' | 'avif' | 'webp' | 'png' | 'gif' =
			'jpg';
		let altText = '';
		let description = '';

		// format asset data from different collection feeds
		if (data && 'asset' in data) {
			if (
				data.asset &&
				'alt_text' in data.asset &&
				data.asset.alt_text
			) {
				altText = data.asset.alt_text;
			} else if (
				data.asset &&
				'title' in data.asset &&
				data.asset.title
			) {
				altText = data.asset.title;
			}
			if (
				data.asset &&
				'resource_raw' in data.asset &&
				data.asset.resource_raw?.url
			) {
				assetSource = data.asset?.resource_raw.url;
			} else if (
				data.asset &&
				'resource' in data.asset &&
				data.asset.resource?.raw?.public_id
			) {
				assetSource = data.asset?.resource.raw.public_id;
				assetFormat = data.asset.resource.raw.format ?? 'jpg';
			}
		} else {
			assetSource = '';
		}

		const imgId = useId();
		const generateSourcesArgs: GenerateSourcesProps = {
			asset: assetSource,
			defaultSize: defaultSize ?? {
				width: 600,
				aspect: 342 / 550,
			},
			sizes: sizes ?? [
				{
					minScreenWidth: '1000px',
					width: 1392,
					aspect: 1392 / 784,
				},
				{
					minScreenWidth: '600px',
					width: 1000,
					aspect: 754 / 425,
				},
			],
			defaultFormat: assetFormat,
		};
		const { generateSources } = useCloudinaryAsset();
		const { defaultSource, sources } = generateSources(
			generateSourcesArgs,
		);

		if ('description' in data && data.description) {
			description = data.description;
		}

		return (
			<ErrorBoundary name='Cover Banner'>
				<article
					ref={ref}
					className={classes}
					{...args}
				>
					<div className={styles['image-wrapper']}>
						<Image
							className={styles['img-cont']}
							sources={sources}
							defaultSource={defaultSource}
							altText={altText}
							id={imgId}
						/>
					</div>
					<div className={styles['content-wrapper']}>
						{displayDate !== undefined && (
							<div className={styles['date-wrapper']}>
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
								!buttonText && data.link?.url
									? { url: data.link?.url }
									: undefined
							}
						>
							<Text
								className={styles.title}
								as={`h${heading}`}
								weight='semibold'
								variant='displayXs'
							>
								{data.title}
							</Text>
						</WrapLink>
						<LineClamp
							className={styles['description-wrapper']}
							maxLine={7}
						>
							<Text
								className={styles.description}
								variant='bodySm'
								weight='regular'
							>
								{description}
							</Text>
						</LineClamp>
						{buttonText && data.link?.url !== undefined && (
							<Link
								className={styles['banner-link-btn']}
								to={{ url: data.link.url }}
								variant='primary'
								size='medium'
							>
								<span>{buttonText}</span>
							</Link>
						)}
					</div>
				</article>
			</ErrorBoundary>
		);
	},
);

export default CoverBanner;
