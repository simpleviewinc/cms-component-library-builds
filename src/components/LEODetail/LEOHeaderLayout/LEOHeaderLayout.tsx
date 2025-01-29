import React, { useState, useEffect, forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponentWithChildren } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import LightboxMedia, { LightboxMediaProps } from '../../LightboxMedia/LightboxMedia';
import LightboxButton from '../../LightboxButton';
import Image, { ImageType } from '../../Image';
import FavoriteButton, { FavoriteButtonProps } from '../../FavoriteButton';
import ShareButton, { ShareButtonProps } from '../../ShareButton';
import ExpandButton from '../../ExpandButton';
import { MediaType } from '../../../types/LEO/LEOSharedTypes';
import { GenerateSourcesProps, useCloudinaryAsset } from '../../../hooks';
import { Text } from '../../Text';
import styles from './LEOHeaderLayout.module.css';
import { LightboxSliderProps } from '../../LightboxSlider';

export type LEOHeaderLayoutProps = {
	/**
	 * Sets the image that displays.
	 */
	asset: MediaType[];
	/**
	 * Sets the format of the asset.
	 */
	assetFormat: {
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
} & SVComponentWithChildren &
	FavoriteButtonProps &
	ShareButtonProps &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * To be used in the LEO Detail component. This is the layout for the header content of a LEO detail page.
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
	const [mainAsset, setMainAssets] = useState<ImageType>();

	let slideCount = null;

	if ((sliderMedia as LightboxSliderProps).items.length) {
		slideCount = (sliderMedia as LightboxSliderProps).items.length;
	}

	const { generateSources } = useCloudinaryAsset();
		useEffect(() => {
			if (assetFormat !== undefined && asset) {
				const assetSrc = asset[0].mediaurl;
				const { defaultSource, sources } = generateSources({
					asset: assetSrc || '',
					...assetFormat,
				});

				const formattedAssets = {
					sources,
					defaultSource,
					altText: asset[0].mediadesc,
					loading: assetFormat.loading
						? assetFormat.loading
						: 'lazy',
					dimensions: assetFormat.dimensions
						? assetFormat.dimensions
						: 'auto',
					id: `${asset[0].mediaid || asset[0].mediaurl || new Date()}`,
				};

				setMainAssets(formattedAssets);
			}
		}, [assetFormat, asset, generateSources]);

	return (
		<ErrorBoundary name='LEO Header Layout'>
			<div
				ref={ref}
				className={classes}
				style={
					{
						'--leo-header-asset-aspect-ratio': `${assetFormat.defaultSize.aspect}`,
						...style,
					} as React.CSSProperties
				}
				{...otherProps}
			>
				<div className={styles['header-wrapper']}>
					<div className={styles['cta-wrapper']}>
						<FavoriteButton favoritesData={favoritesData} />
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
						/>
					</div>
					<div className={styles['content-wrapper']}>
						<Text
							className={styles.title}
							variant='displayXs'
						>
							{title}
						</Text>
						{children}
					</div>
					<div className={styles['image-wrapper']}>
						<div className={styles.image}>
							{mainAsset && (
								<Image
									defaultSource={mainAsset.defaultSource}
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
