import React, { forwardRef, useEffect, useState } from 'react';
import { da } from 'date-fns/locale';
import ErrorBoundary from '../../ErrorBoundary';
import {
	HeadingType,
	SVComponentWithChildren,
} from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import * as DataTypes from '../../../types/data-types';
import { VariantTypes } from '../types';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import SlideMedia from '../../SlideMedia';
import {
	GenerateSourcesProps,
	useCloudinaryAsset,
} from '../../../hooks';
import { ImageType } from '../../Image';
import PhotoCredit from '../../PhotoCredit';
import styles from './PostcardLayout.module.css';

// TODO: Delete `aria-label` and `sanitizedArgs` if not needed
// TODO: Delete all `TODO` comments in file.

export type PostcardLayoutProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * Determines the heading tag in the Slide's title.
	 */
	heading: HeadingType;
	/**
	 * Tuple to set the aspect ratio, `[width, height]`
	 */
	imageAspectRatio?: [number, number];
	/**
	 * The type of LEO slide being rendered
	 */
	slideType: VariantTypes;
	/**
	 * Determines if the trip builder is available
	 */
	hasTripBuilder: boolean;
	/**
	 * Determines if the photo credit should be displayed
	 */
	showPhotoCredit?: boolean;
	/**
	 * Component or information displayed to the left of the image when in the large variant.
	 */
	contentLeft?: React.ReactNode;
	/**
	 * Subtitle displayed
	 */
	subtitle?: React.ReactNode;
	/**
	 * Aria label attribute for screen readers
	 */
	assetFormat: {
		loading?: 'lazy' | 'eager';
		dimensions?: 'auto' | 'unset';
	} & Omit<GenerateSourcesProps, 'asset'>;
	'aria-label'?: string;
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

// TODO: Describe the component below. This description acts as Storybook documentation.
/*
 *
 */
const PostcardLayout = forwardRef<HTMLDivElement, PostcardLayoutProps>(
	function PostcardLayout(
		{
			data,
			heading,
			imageAspectRatio,
			slideType,
			hasTripBuilder,
			showPhotoCredit,
			contentLeft,
			subtitle,
			assetFormat,
			className = '',
			children,
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'postcard-layout',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const [assets, setAssets] = useState<ImageType>();

		// const ariaLabel = args?.['aria-label'];
		const sanitizedArgs = { ...args };
		delete sanitizedArgs['aria-label'];

		const { generateSources } = useCloudinaryAsset();

		useEffect(() => {
			const assetSrc = data.asset.thumbnail;
			const { defaultSource, sources } = generateSources({
				asset: assetSrc || '',
				...assetFormat,
			});
			if (!sources?.length) {
				return;
			}
			const formattedAssets: ImageType = {
				sources,
				defaultSource,
				altText: '',
				loading: assetFormat.loading
					? assetFormat.loading
					: 'lazy',
				dimensions: assetFormat.dimensions
					? assetFormat.dimensions
					: 'auto',
				id: `id${new Date()}`,
			};
			setAssets(formattedAssets);
		}, [assetFormat, data.asset, generateSources]);

		if (!assets) {
			return null;
		}

		return (
			<ErrorBoundary name='PostcardLayout'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				>
					<div className={styles['content-wrapper']}>
						{!!subtitle && <div>{subtitle}</div>}
						<Text
							className={styles.title}
							as={`h${heading}`}
							variant='textMd'
							weight='semibold'
						>
							<WrapLink
								link={data.link}
								className={styles['card-link']}
							>
								{data.title}
							</WrapLink>
						</Text>
						<div className={styles.details}>{children}</div>
					</div>

					<div className={styles['image-wrapper']}>
						{showPhotoCredit && (
							<PhotoCredit
								variant='contained'
								title={data.credit}
							/>
						)}
						{!!data.asset && (
							<SlideMedia
								className={styles.media}
								asset={assets as ImageType}
								aspectRatio={imageAspectRatio}
								favBtnPadding={16}
								favoritesData={
									data.recid
										? {
												type: data.type,
												id: data.recid,
										  }
										: undefined
								}
								type={data.asset.type}
								hasTripBuilder={hasTripBuilder}
								link={data.link}
							/>
						)}
					</div>
					{!!contentLeft && (
						<div className={styles['content-left']}>
							{contentLeft}
						</div>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default PostcardLayout;
