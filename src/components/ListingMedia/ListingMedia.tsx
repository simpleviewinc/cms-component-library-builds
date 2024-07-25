import React, { forwardRef, useState, useEffect } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import Image, { ImageType } from '../Image';
import { GenerateSourcesProps, useCloudinaryAsset } from '../../hooks';
import FavoriteButton from '../FavoriteButton';
import ListingMediaSlider from './ListingMediaSlider';
import { LinkAsset, WrapLink } from '../Link';
import styles from './ListingMedia.module.css';
import ErrorBoundary from '../ErrorBoundary';
import { MediaType } from '../../types/LEO/LEOSharedTypes';

export type ListingMediaProps = {
	/**
	 * Sets the image(s)
	 */
	asset: MediaType[];
	/**
	 * Sets the format of all images
	 */
	assetFormat: {
		loading?: 'lazy' | 'eager';
		dimensions?: 'auto' | 'unset';
	} & Omit<GenerateSourcesProps, 'asset'>;
	/**
	 * Determines whether to render the Favorites button.
	 */
	hasTripBuilder?: boolean;
	/**
	 * The type and id of the favorited LEO listing.
	 */
	favoritesData?: {
		type: string;
		id: string | number;
	};
	/**
	 * Adds a link to wrap the image.
	 */
	link?: LinkAsset;
	/**
	 * Sets the padding around the favorites button (px).
	 */
	favBtnPadding?: number;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The `ListingMedia` component renders an image with a controlled aspect ratio, as well as a favorites button, if needed. This is primarily used LEO listings.
 */
const ListingMedia = forwardRef<HTMLDivElement, ListingMediaProps>(
	function ListingMedia(
		{
			asset,
			assetFormat,
			hasTripBuilder = false,
			link = undefined,
			favBtnPadding = 16,
			favoritesData,
			className = '',
			...otherProps
		},
		ref,
	) {
		const [arrowsVisible, setArrowsVisible] = useState(false);
		const [assets, setAssets] = useState<ImageType[]>([]);
		const classes = getClasses({
			classes: [
				'listing-img-cont',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		useEffect(() => {
			const handleKeyUp = (e: KeyboardEvent) => {
				const targetButton = e.target as HTMLElement;
				if (
					e.key === 'Tab' &&
					targetButton.hasAttribute('data-btn-direction') &&
					!targetButton.hasAttribute('disabled')
				) {
					setArrowsVisible(true);
				} else if (
					e.key === 'Tab' &&
					e.shiftKey &&
					!targetButton.hasAttribute('data-btn-direction')
				) {
					setArrowsVisible(false);
				} else if (
					(e.key === ' ' || e.key === 'Enter') &&
					targetButton.hasAttribute('data-btn-direction')
				) {
					setArrowsVisible(true);
				} else if (e.key !== 'Shift') {
					setArrowsVisible(false);
				}
			};
			document.addEventListener('keyup', handleKeyUp);

			return () => {
				document.removeEventListener('keyup', handleKeyUp);
			};
		}, []);

		const handleMouseLeave = () => {
			setArrowsVisible(false);
		};

		const { generateSources } = useCloudinaryAsset();
		useEffect(() => {
			if (assetFormat !== undefined) {
				const formattedAssets = asset.map((a) => {
					const assetSrc = a.mediaurl;
					const { defaultSource, sources } = generateSources({
						asset: assetSrc || '',
						...assetFormat,
					});
					return {
						sources,
						defaultSource,
						altText: a.mediadesc,
						loading: assetFormat.loading
							? assetFormat.loading
							: 'lazy',
						dimensions: assetFormat.dimensions
							? assetFormat.dimensions
							: 'auto',
						id: `${a.mediaid || a.mediaurl || new Date()}`,
					};
				});
				setAssets(formattedAssets);
			}
		}, [assetFormat, asset, generateSources]);

		return (
			<ErrorBoundary name='Listing Media'>
				<div
					className={`${classes} ${
						arrowsVisible === true && styles.visible
					}`}
					style={
						{
							'--aspect-ratio': `${assetFormat.defaultSize.aspect}`,
							'--image-padding': `${favBtnPadding}px`,
						} as React.CSSProperties
					}
					onMouseLeave={handleMouseLeave}
					ref={ref}
					{...otherProps}
				>
					{!!hasTripBuilder && favoritesData && (
						<FavoriteButton
							className={styles['favorites-button']}
							favoritesData={favoritesData}
						/>
					)}
					{assets.length > 1 && (
						<ListingMediaSlider>
							{assets.map((a) => (
								<div
									key={`${a.id}`}
									data-alt-tag={a.altText}
								>
									<WrapLink
										className={
											styles['image-wraplink']
										}
										link={link}
										aria-hidden
										tabIndex={-1}
									>
										<Image
											id={`${a.id}`}
											className={
												styles['listing-image']
											}
											sources={a.sources}
											defaultSource={
												a.defaultSource
											}
											altText={a.altText}
											loading={a.loading}
										/>
									</WrapLink>
								</div>
							))}
						</ListingMediaSlider>
					)}
					{assets.length === 1 && (
						<WrapLink
							className={styles['image-wraplink']}
							link={link}
							aria-hidden
							tabIndex={-1}
						>
							<Image
								id={asset[0].id}
								className={styles['listing-image']}
								id={`${assets[0].id}`}
								sources={assets[0].sources}
								defaultSource={assets[0].defaultSource}
								altText={assets[0].altText}
								loading={assets[0].loading || 'lazy'}
							/>
						</WrapLink>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default ListingMedia;
