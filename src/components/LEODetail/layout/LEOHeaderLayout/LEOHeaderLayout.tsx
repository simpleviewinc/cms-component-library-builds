import React, { useState, useEffect, forwardRef } from 'react';
import ErrorBoundary from '../../../ErrorBoundary';
import { SVComponentWithChildren } from '../../../../types/shared';
import { getClasses } from '../../../../lib/componentLib';
import LightboxMedia, {
	LightboxMediaProps,
} from '../../../LightboxMedia/LightboxMedia';
import LightboxButton from '../../../LightboxButton';
import Image, { ImageType } from '../../../Image';
import FavoriteButton, {
	FavoriteButtonProps,
} from '../../../FavoriteButton';
import ShareButton, { ShareButtonProps } from '../../../ShareButton';
import ExpandButton from '../../../ExpandButton';
import { MediaType } from '../../../../types/LEO/LEOSharedTypes';
import {
	GenerateSourcesProps,
	useCloudinaryAsset,
} from '../../../../hooks';
import { Text } from '../../../Text';
import { LightboxSliderProps } from '../../../LightboxSlider';
import styles from './LEOHeaderLayout.module.css';

export type LEOHeaderLayoutProps = {
	/**
	 * Sets the image that displays.
	 */
	asset: MediaType;
	/**
	 * Sets the format of the asset.
	 */
	assetFormat?: {
		loading?: 'lazy' | 'eager';
		dimensions?: 'auto' | 'unset';
	} & Omit<GenerateSourcesProps, 'asset'>;
	/**
	 * Array of images or videos that will display in a Lightbox.
	 */
	sliderMedia?: LightboxMediaProps['media'];
	/**
	 * Sets the title.
	 */
	title: string;
	/**
	 * Sets favorite button information.
	 */
	favoritesData?: FavoriteButtonProps['favoritesData'];
} & SVComponentWithChildren &
	ShareButtonProps &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * To be used in the LEO Detail component. This is the layout for the header content of a LEO detail page.
 *
 *  The following are some of the CSS variables can be utilized for easy conditional rendering to override default styles:
 * - `--leo-header-min-height-override` overrides the minimum height of the LEO Header.
 * - `--leo-header-content-wrapper-margin-inline-override` overrides the inline padding of the LEO Header content.
 * - `--leo-header-content-wrapper-margin-block-override` overrides the block padding of the LEO Header content.

 * - `--leo-header-title-font-size-override` overrides the title font size.
 * - `--leo-header-title-letter-spacing-override` overrides the title letter spacing.
 * - `--leo-header-title-line-height-override` overrides the title line height.
 * - `--leo-header-title-font-weight-override` overrides the title font weight.
 */

const LEOHeaderLayout = forwardRef<
	HTMLDivElement,
	LEOHeaderLayoutProps
>(function LEOHeaderLayout(
	{
		sliderMedia,
		favoritesData,
		asset,
		assetFormat,
		title,
		popoverArgs,
		buttonIcon,
		buttonText,
		style,
		children,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['leo-header-layout', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const [isOpen, setIsOpen] = useState<boolean | boolean[]>(false);
	const [mainAsset, setMainAsset] = useState<ImageType>();
	const [slideCount, setSlideCount] = useState<number | null>(null);

	useEffect(() => {
		if ((sliderMedia as LightboxSliderProps)?.items.length) {
			setSlideCount(
				(sliderMedia as LightboxSliderProps).items.length,
			);
			if (!asset) {
				const sliderFirstAsset = (
					sliderMedia as LightboxSliderProps
				)?.items.find((item) => item.type === 'image');
				if (sliderFirstAsset) {
					const defaultAsset = {
						id: sliderFirstAsset._id,
						defaultSource: {
							imageUrl:
								sliderFirstAsset.defaultImage ||
								sliderFirstAsset.source,
						},
						caption: sliderFirstAsset.caption,
						credit: sliderFirstAsset.credit,
					};
					setMainAsset(defaultAsset);
				}
			}
		}
	}, [asset, sliderMedia]);

	const { generateSources } = useCloudinaryAsset();
	useEffect(() => {
		if (assetFormat !== undefined && asset) {
			const assetSrc = asset.mediaurl;
			const { defaultSource, sources } = generateSources({
				asset: assetSrc || '',
				...assetFormat,
			});

			const formattedAssets = {
				sources,
				defaultSource,
				altText: asset.mediadesc,
				loading: assetFormat.loading
					? assetFormat.loading
					: 'eager',
				dimensions: assetFormat.dimensions
					? assetFormat.dimensions
					: 'auto',
				id: `${asset.mediaid || asset.mediaurl || new Date()}`,
			};

			setMainAsset(formattedAssets);
		}
	}, [assetFormat, asset, generateSources]);

	return (
		<ErrorBoundary name='LEO Header Layout'>
			<div
				ref={ref}
				className={classes}
				style={
					{
						'--leo-header-asset-aspect-ratio': `${assetFormat?.defaultSize.aspect}`,
						...style,
					} as React.CSSProperties
				}
				{...otherProps}
			>
				<div className={styles['header-wrapper']}>
					<div className={styles['cta-wrapper']}>
						{favoritesData && (
							<FavoriteButton
								favoritesData={favoritesData}
							/>
						)}
						<ShareButton
							colorVariant='dark'
							popoverArgs={
								popoverArgs || {
									placement: {
										anchor: 'relative',
										position: 'bottom',
										alignment: 'end',
										gap: 5,
									},
									dismiss: 'auto',
								}
							}
							buttonIcon={buttonIcon}
							buttonText={buttonText}
						/>
					</div>
					<div className={styles['content-wrapper']}>
						<Text
							className={styles.title}
							variant='displayXs'
							as='h1'
						>
							{title}
						</Text>
						{children}
					</div>
					<div className={styles['image-wrapper']}>
						<div className={styles.image}>
							{mainAsset && (
								<Image
									defaultSource={
										mainAsset.defaultSource
									}
									id={mainAsset.id}
									altText={mainAsset.altText}
									sources={mainAsset.sources}
									credit={mainAsset.credit}
								/>
							)}
						</div>
						{sliderMedia && slideCount && (
							<>
								<LightboxButton
									className={
										styles['lightbox-expand-button']
									}
									isOpen={isOpen}
									setIsOpen={setIsOpen}
									customButton={
										<ExpandButton
											icon={{
												name: 'images',
												appearance:
													'sharp-regular',
											}}
										/>
									}
								>
									{`(${slideCount})`}
								</LightboxButton>
								<LightboxMedia
									isOpen={isOpen}
									setIsOpen={setIsOpen}
									type={
										slideCount === 1
											? 'image'
											: 'slider'
									}
									media={sliderMedia}
								/>
							</>
						)}
					</div>
				</div>
			</div>
		</ErrorBoundary>
	);
});

export default LEOHeaderLayout;
