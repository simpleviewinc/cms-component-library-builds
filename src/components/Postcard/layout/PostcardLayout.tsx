import React, { forwardRef, useEffect, useState } from 'react';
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
	 * Component or information displayed to displaay on top of the picture.
	 */
	stickerOverlay?: React.ReactNode;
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
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The `PostcardLayout` component handles the layout of the Postcards.
 */
const PostcardLayout = forwardRef<HTMLDivElement, PostcardLayoutProps>(
	function PostcardLayout(
		{
			data,
			heading,
			slideType,
			hasTripBuilder,
			showPhotoCredit,
			contentLeft,
			stickerOverlay: pictureContent,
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
				slideType,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const [assets, setAssets] = useState<ImageType>();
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
					{...args}
				>
					{true && (
						<Text
							as='span'
							variant='slideSponsored'
							className={styles.sponsored}
						>
							Sponsored
						</Text>
					)}
					<div className={styles['content-wrapper']}>
						{!!subtitle && <div>{subtitle}</div>}
						{!!data.title && (
							<WrapLink
								link={data.link || undefined}
								className={styles['slide-wraplink']}
							>
								<Text
									className={styles.title}
									as={`h${heading}`}
									variant='textMd'
									weight='semibold'
								>
									{data.title}
								</Text>
							</WrapLink>
						)}
						<div className={styles.content}>{children}</div>
						{showPhotoCredit && data.credit && (
							<PhotoCredit
								variant='uncontained'
								hideIcon
								title={data.credit}
							/>
						)}
					</div>
					<div className={styles['image-wrapper']}>
						{!!pictureContent && (
							<div className={styles['picture-content']}>
								{pictureContent}
							</div>
						)}
						{showPhotoCredit && data.credit && (
							<PhotoCredit
								variant='contained'
								title={data.credit}
							/>
						)}
						{!!data.asset && (
							<SlideMedia
								className={styles.media}
								asset={assets as ImageType}
								favBtnPadding={12}
								favoritesData={
									data.recid
										? {
												type: data.type,
												id: data.recid,
										  }
										: undefined
								}
								aria-label={data.title}
								type={data.asset.type}
								hasTripBuilder={hasTripBuilder}
								link={data.link}
							/>
						)}
					</div>

					{!!contentLeft && (
						<WrapLink
							className={styles['content-left']}
							link={data.link || undefined}
						>
							{contentLeft}
						</WrapLink>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default PostcardLayout;
